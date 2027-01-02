#!/usr/bin/env python3
"""
Automated Daily Blog Post Generator for Developer Portfolio
Uses OpenRouter API to generate exactly one high-quality, non-duplicate technical blog post per day.
OpenRouter proxies requests through IPs that are not blocked by GitHub Actions runners.
"""

import json
import os
import re
import sys
import urllib.request
import urllib.error
from datetime import datetime

# Path configuration
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSTS_DIR = os.path.join(PROJECT_ROOT, "data", "posts")

OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_MODEL = "google/gemma-4-31b-it:free"
# Fallback free models in priority order (if primary is unavailable or returns invalid output)
FREE_MODEL_FALLBACKS = [
    "google/gemma-4-31b-it:free",
    "google/gemma-4-26b-a4b-it:free",
    "z-ai/glm-5.3:free",
    "meta/muse-ember-1.1:free",
    "nvidia/nemotron-3.5-lightning:free",
    "openrouter/free",
]

PROJECT_CONTEXT = """
Portfolio Owner: Roshan Lal Yogi (rly09)
Role: Software Engineer, Mobile & Web Developer, AI Practitioner
Experience: Research Intern at Samsung R&D Institute India (current); previously Project Intern at Trucxo Logistics and Flutter Developer Intern at Spazorlabs.
Core Technologies: Flutter, Kotlin, Jetpack Compose, Next.js, React, Supabase, Python, FastAPI, TypeScript, LLMs, VS Code Extensions, Scikit-learn.

Projects in Portfolio:
- Farmaish (formerly Bolo AI): Voice assistant for Android in English and Hindi that opens apps, starts calls, sets reminders and sends messages after the user confirms them (Flutter, Kotlin, Riverpod, Hive, Gemini API, Groq).
- CaseLens: Legal intelligence platform with semantic search over court judgments from 1950 to 2024 (Flutter, FastAPI, NLP, vector search).
- CodeLoom Explorer: Privacy-first VS Code extension generating interactive 2D knowledge graphs of codebase dependencies (AST, React Flow).
- Chanakya: Legal intelligence platform predicting legal outcomes using historical case data (Flutter, FastAPI, FAISS, Linear Regression).
- SyncMind: Chrome extension transferring conversation context between Claude, ChatGPT, Gemini, and Perplexity (Plasmo Framework, React, Tailwind CSS).
- Career Verse: Full-stack Flutter app with AI-powered career path recommendations and Supabase backend.
- ROT: Screen time tracker and accountability app (Flutter, Riverpod).
- Chennai House Price Prediction: Machine learning model for housing market trends (Python, Scikit-learn).
- Chalchitra: Cross-platform movie discovery app with recommendation algorithm (Flutter, Cosine Similarity).
- Mil: Modern social media platform with real-time updates (Flutter, BLoC, Firebase).
"""

def get_existing_posts():
    """Reads all existing post JSON files in POSTS_DIR."""
    if not os.path.exists(POSTS_DIR):
        os.makedirs(POSTS_DIR, exist_ok=True)
        return []

    posts = []
    for filename in os.listdir(POSTS_DIR):
        if filename.endswith(".json"):
            filepath = os.path.join(POSTS_DIR, filename)
            try:
                with open(filepath, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    data["_filename"] = filename
                    posts.append(data)
            except Exception as e:
                print(f"Warning: Failed to read {filename}: {e}", file=sys.stderr)
    return posts

def generate_slug(title):
    """Generates a clean URL-friendly slug from title."""
    slug = title.lower()
    slug = re.sub(r'[^a-z0-9\s-]', '', slug)
    slug = re.sub(r'[\s-]+', '-', slug).strip('-')
    return slug[:50]

def slugify_date(date_str):
    """Converts 'Month DD, YYYY' to 'YYYY-MM-DD'."""
    try:
        dt = datetime.strptime(date_str, "%B %d, %Y")
        return dt.strftime("%Y-%m-%d")
    except Exception:
        return datetime.now().strftime("%Y-%m-%d")

def format_today_date():
    """Formats current date as 'Month DD, YYYY' (e.g. August 11, 2026)."""
    now = datetime.now()
    # Handle day formatting without leading zeros if needed
    day = now.day
    return now.strftime(f"%B {day}, %Y")

def extract_json_object(raw_content):
    """Extracts the outermost JSON object from a model response string."""
    cleaned = raw_content.strip()
    if "```" in cleaned:
        cleaned = re.sub(r"^```(?:json)?\s*\n?", "", cleaned, flags=re.MULTILINE)
        cleaned = re.sub(r"\n?```\s*$", "", cleaned, flags=re.MULTILINE)
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end != -1 and end > start:
        cleaned = cleaned[start:end + 1]
    return cleaned.strip()


def has_real_text(value):
    """False for blank strings and punctuation-only placeholders such as "..."."""
    return isinstance(value, str) and any(char.isalnum() for char in value)


def parse_and_validate_post(raw_content, existing_titles, next_id, today_formatted):
    """Parses raw model output and validates it against the portfolio Post schema."""
    if not raw_content or not raw_content.strip():
        raise ValueError("Model returned empty content.")

    cleaned_json_str = extract_json_object(raw_content)
    try:
        post_data = json.loads(cleaned_json_str)
    except json.JSONDecodeError as e:
        raise ValueError(f"Failed to parse JSON response: {e}") from e

    if not isinstance(post_data, dict):
        raise ValueError("Generated JSON root must be an object.")

    for field in ("title", "excerpt"):
        value = post_data.get(field)
        if not has_real_text(value):
            raise ValueError(f"Generated post '{field}' must contain real text.")
        post_data[field] = value.strip()

    content = post_data.get("content")
    if not isinstance(content, list) or len(content) == 0:
        raise ValueError("Generated post 'content' must be a non-empty list of blocks.")

    normalized_blocks = []
    for idx, block in enumerate(content):
        if not isinstance(block, dict) or "type" not in block or "text" not in block:
            raise ValueError(f"Content block at index {idx} is invalid: {block}")
        block_type = str(block["type"]).strip().lower()
        if block_type in ("h1", "h2", "h4"):
            block_type = "h3"
        if block_type not in ("p", "h3", "blockquote"):
            raise ValueError(f"Invalid block type '{block['type']}' at index {idx}.")
        text = block["text"]
        if not has_real_text(text):
            raise ValueError(f"Content block at index {idx} has no real text.")
        cleaned_block = {"type": block_type, "text": text.strip()}
        if block_type == "blockquote" and isinstance(block.get("author"), str) and block["author"].strip():
            cleaned_block["author"] = block["author"].strip()
        normalized_blocks.append(cleaned_block)

    post_data["content"] = normalized_blocks

    # Duplicate title safety check
    generated_title_lower = post_data["title"].lower()
    for existing_title in existing_titles:
        if generated_title_lower == existing_title.lower():
            raise ValueError(f"Generated title '{post_data['title']}' duplicates an existing title.")

    # Enforce canonical ID and today's date
    post_data["id"] = next_id
    post_data["date"] = today_formatted
    return post_data


def request_model_completion(headers, model, messages):
    """Calls OpenRouter chat completions, retrying once without optional params on HTTP 400."""
    base_payload = {
        "model": model,
        "messages": messages,
        "temperature": 0.7,
        "max_tokens": 4000,
    }
    preferred_payload = {
        **base_payload,
        "response_format": {"type": "json_object"},
        "include_reasoning": False,
        "reasoning": {"exclude": True},
    }

    for idx, payload in enumerate((preferred_payload, base_payload)):
        req = urllib.request.Request(
            OPENROUTER_API_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers=headers,
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as response:
                res_body = response.read().decode("utf-8")
                res_json = json.loads(res_body)
                if "error" in res_json:
                    err_msg = res_json["error"].get("message", str(res_json["error"]))
                    raise RuntimeError(f"API error: {err_msg}")
                choices = res_json.get("choices") or []
                if not choices:
                    raise RuntimeError("API response contained no choices.")
                message = choices[0].get("message") or {}
                content = message.get("content")
                if not isinstance(content, str) or not content.strip():
                    raise RuntimeError("Model returned empty or null message content.")
                return content.strip()
        except urllib.error.HTTPError as e:
            err_text = e.read().decode("utf-8", errors="ignore")
            # Retry with minimal payload only if provider rejected optional parameters with 400
            if e.code == 400 and idx == 0:
                print(f"  Model {model} rejected optional parameters (HTTP 400); retrying with base payload...")
                continue
            raise RuntimeError(f"HTTP {e.code}: {err_text[:300]}") from e

    raise RuntimeError(f"Model {model} failed without a response.")


def main():
    api_key = os.environ.get("OPENROUTER_API_KEY")
    if not api_key:
        print("Error: OPENROUTER_API_KEY environment variable is not set.", file=sys.stderr)
        sys.exit(1)

    env_model = os.environ.get("OPENROUTER_MODEL", "").strip()
    model_name = env_model or DEFAULT_MODEL
    # Build deduplicated ordered list of non-empty models to try
    models_to_try = list(dict.fromkeys([model_name] + FREE_MODEL_FALLBACKS))
    today_formatted = format_today_date()
    today_iso = datetime.now().strftime("%Y-%m-%d")

    print(f"Starting daily blog post generation process for date: {today_formatted}")
    print(f"Primary OpenRouter model: {model_name}")

    existing_posts = get_existing_posts()
    print(f"Found {len(existing_posts)} existing blog post(s).")

    # Duplicate date check: Stop cleanly if blog for today already exists
    for post in existing_posts:
        post_date = post.get("date", "")
        # Compare formatted date or ISO slug date
        if post_date == today_formatted or post.get("_filename", "").startswith(today_iso):
            print(f"SUCCESS: A blog post for today ({post_date}) already exists ('{post.get('title')}'). Stopping without duplicate creation.")
            sys.exit(0)

    # Gather existing titles and excerpts for strict duplicate prevention prompt
    existing_titles = [p.get("title", "") for p in existing_posts if p.get("title")]
    existing_titles_formatted = "\n".join(f"- {t}" for t in existing_titles)

    # Determine max ID
    existing_ids = [p.get("id", 0) for p in existing_posts if isinstance(p.get("id"), int)]
    next_id = (max(existing_ids) + 1) if existing_ids else 1

    prompt = f"""
You are the technical writer for Roshan Lal Yogi's developer portfolio website (Porty).
Write EXACTLY ONE complete, high-quality, developer-focused blog post for today's date ({today_formatted}).

{PROJECT_CONTEXT}

STRICT DUPLICATE PREVENTION:
The following post titles ALREADY exist in the portfolio blog. Do NOT write about these exact topics, and do NOT create minor variations of them:
{existing_titles_formatted}

REQUIREMENTS FOR THE BLOG POST:
1. ORIGINAL & HANDS-ON: Focus on practical software engineering, AI/ML integration, mobile/web architecture, design systems, code quality, developer tooling, or real lessons learned from building software.
2. NATURAL & HUMAN-LIKE: Write in an insightful, reflective, grounded voice of a passionate developer. Avoid generic AI filler, buzzwords, or superficial bullet lists.
3. CONTEXTUALLY ACCURATE: You may reference Roshan's actual stack or projects (e.g., Flutter, Next.js, Supabase, LLMs, VS Code extensions) where relevant, but NEVER fabricate personal experiences or claim unverified projects.
4. STRUCTURE: Use paragraphs ('p'), section headers ('h3'), and optionally quotes ('blockquote').
5. STRICT JSON OUTPUT FORMAT ONLY:
Return ONLY a raw JSON object with NO markdown wrapping, NO markdown ```json blocks, NO commentary before or after.

EXAMPLE of correctly filled-in output (your topic and content must be completely different):
{{
  "id": 99,
  "title": "Why State Management Matters More Than Your Framework",
  "excerpt": "Frameworks come and go, but how you manage state defines whether your app scales or crumbles.",
  "date": "August 16, 2026",
  "content": [
    {{"type": "p", "text": "Every major rewrite I have seen had one thing in common — state was scattered everywhere."}},
    {{"type": "h3", "text": "The Hidden Cost of Implicit State"}},
    {{"type": "p", "text": "When state lives in props, local variables, and global singletons simultaneously, no one owns it. Bugs become impossible to trace."}},
    {{"type": "blockquote", "text": "Make state explicit or it will make your bugs implicit.", "author": "Unknown"}},
    {{"type": "p", "text": "Patterns like BLoC in Flutter or Zustand in React succeed because they enforce a single source of truth."}}
  ]
}}

Now write a BRAND NEW original blog post with id={next_id} and date="{today_formatted}". Write real content — do NOT copy the example above. Output raw JSON only.
"""

    messages = [
        {
            "role": "system",
            "content": "You are a specialized JSON generator for technical blog posts. You output only strict, valid JSON matching the requested schema without any markdown formatting or explanations."
        },
        {
            "role": "user",
            "content": prompt.strip()
        }
    ]

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "HTTP-Referer": "https://github.com/rly09/porty-a-portfolio-website",
        "X-Title": "Porty Daily Blog Generator"
    }

    print("Requesting blog post generation from OpenRouter API...")

    last_error = None
    post_data = None
    for attempt_model in models_to_try:
        print(f"Trying model: {attempt_model}")
        try:
            raw_content = request_model_completion(headers, attempt_model, messages)
            post_data = parse_and_validate_post(raw_content, existing_titles, next_id, today_formatted)
            print(f"  Success with model: {attempt_model}")
            break
        except Exception as e:
            print(f"  Model {attempt_model} failed: {e}")
            last_error = str(e)
            continue

    if post_data is None:
        print(
            f"Warning: All models failed; skipping today's post. Last error: {last_error}",
            file=sys.stderr,
        )
        sys.exit(0)

    generated_title = post_data["title"]
    slug = generate_slug(generated_title) or f"post-{next_id}"
    filename = f"{today_iso}-{slug}.json"
    output_path = os.path.join(POSTS_DIR, filename)

    # Save to file
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(post_data, f, indent=2, ensure_ascii=False)

    print("SUCCESS: Daily blog post successfully created!")
    print(f"Title: '{generated_title}'")
    print(f"File Path: {output_path}")

if __name__ == "__main__":
    main()

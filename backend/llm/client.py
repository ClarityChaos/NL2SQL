# models/client.py

import httpx
import logging
from typing import Optional

# Configuration
LLM_API_URL = "http://127.0.0.1:8080/v1/chat/completions"

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


async def generate_response(prompt: str) -> Optional[str]:
    """
    Asynchronously generates a valid SQL query from a natural language prompt using an LLM API.

    Args:
        prompt (str): The user's natural language prompt (e.g., "Find users older than 30 with salary > 50k").

    Returns:
        Optional[str]: The generated SQL query (or None if failed or invalid).
    """
    try:
        # Prepare the request payload
        payload = {
            "messages": [
                {
                    "role": "system",
                    "content": "You are an expert SQL query generator. Return only valid SQL queries. "
                              "Do not include any explanations, markdown, code comments, or formatting. "
                              "Return exactly one SQL statement. If uncertain, return NULL or empty string."
                },
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.1,
            "max_tokens": 512,
            "stream": False,
            "model": "gpt-4"  # optional: if you're using a specific model
        }

        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(LLM_API_URL, json=payload)

            # Raise an HTTP error if the server responded with an error status
            response.raise_for_status()

            result = response.json()

            # Extract response content
            content = result["choices"][0]["message"]["content"].strip()

            # Basic SQL validation: check for common SQL keywords
            valid_keywords = {"SELECT", "INSERT", "UPDATE", "DELETE", "CREATE", "DROP", "ALTER", "TRUNCATE"}
            if not content or not content.strip().startswith(tuple(valid_keywords)):
                logger.warning(f"Generated response is not a valid SQL command: {content}")
                return None

            # Return the SQL query
            return content

    except httpx.TimeoutException:
        logger.error("LLM API request timed out after 120 seconds.")
        return None
    except httpx.HTTPStatusError as e:
        logger.error(f"LLM API returned HTTP error {e.response.status_code}: {e.response.text}")
        return None
    except Exception as e:
        logger.exception(f"Unexpected error occurred while generating SQL: {e}")
        return None


# Example usage (uncomment to test)
# if __name__ == "__main__":
#     prompt = "List all users with age over 30 and salary above 50,000."
#     sql = asyncio.run(generate_response(prompt))
#     print("Generated SQL:", sql)

import httpx

LLM_API_URL = "http://127.0.0.1:8080/v1/chat/completions"


async def generate_response(prompt: str):

    payload = {
        "messages": [
            {
                "role": "system",
                "content": "You are an expert SQL query generator. Return only valid SQL queries.",
            },
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.1,
        "max_tokens": 512,
        "stream": False,
    }

    async with httpx.AsyncClient(timeout=120.0) as client:
        response = await client.post(LLM_API_URL, json=payload)

        response.raise_for_status()

        result = response.json()

        return result["choices"][0]["message"]["content"]

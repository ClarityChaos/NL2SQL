from fastapi import FastAPI
from pydantic import BaseModel
from llm.client import generate_response

app = FastAPI(title="NL2SQL API")


class QueryRequest(BaseModel):
    question: str


@app.post("/generate-sql")
async def generate_sql(request: QueryRequest):

    sql = await generate_response(request.question)

    return {
        "sql": sql
    }

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from llm.client import generate_sql

app = FastAPI(title="NL2SQL API")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class QueryRequest(BaseModel):
    question: str


@app.post("/generate-sql")
def generate(request: QueryRequest):
    sql = generate_sql(request.question)

    return {"sql": sql}

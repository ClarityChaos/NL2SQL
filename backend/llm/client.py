from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

# Connect to local Qwen through llama.cpp
llm = ChatOpenAI(
    model="local-qwen",
    base_url="http://127.0.0.1:8080/v1",
    api_key="not-needed",
    temperature=0.1,
    max_tokens=2048,
    use_responses_api=False,
)


# Define the prompt
prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
        You are an expert SQL query generator.

        Generate valid MySQL 8.0 queries.
        Return only SQL.
        Do not include explanations or markdown.
        """,
        ),
        ("human", "{question}"),
    ]
)


# Build the LangChain pipeline
sql_chain = prompt | llm | StrOutputParser()


def generate_sql(question: str) -> str:
    return sql_chain.invoke({"question": question})

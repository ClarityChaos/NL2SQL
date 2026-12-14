from fastapi import FastAPI

app = FastAPI(title="NL2SQL API")


@app.get("/")
def root():
    return {"message": "NL2SQL Backend is running!"}

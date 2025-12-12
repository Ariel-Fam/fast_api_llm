from fastapi import FastAPI, Depends, HTTPException, Header
import ollama
import requests


app = FastAPI()


@app.post("/generate")
async def generate(prompt: str):
    chat = ollama.chat(model="llama3.1", messages=[{"role": "user", "content": prompt}])
    print({"ai_response": chat["message"]["content"]})
    return {"ai_response": chat["message"]["content"]}




# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="0.0.0.0", port=8000)
#



# url_python_pic = "https://imgs.xkcd.com/comics/python.png"
#
# r = requests.get(url_python_pic)
#
# dir = help(r)
#
# print(dir)


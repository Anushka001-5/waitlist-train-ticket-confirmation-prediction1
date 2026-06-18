import requests
import os

url = "https://irctc-train-api.p.rapidapi.com/api/v1/train-details"

querystring = {"trainNo": "12060"}  

headers = {
    "X-RapidAPI-Key": os.getenv("RAPID_API_KEY"),
    "X-RapidAPI-Host": "irctc-train-api.p.rapidapi.com"
}

response = requests.get(url, headers=headers, params=querystring)

print(response.status_code)

data = response.text

print(data)

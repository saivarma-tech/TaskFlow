from fastapi import APIRouter
import requests

router=APIRouter()

SPRING_URL= "http://localhost:8081"


@router.post("/login")

def login(data:dict):

    response=requests.post(

        f"{SPRING_URL}/users/login",

        json=data

    )

    return response.json()
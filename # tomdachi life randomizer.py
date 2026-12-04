# tomdachi life randomizer
# goal is to create a program that allows me to pick a random mii from my collection when the game asks me to pick a mii. I want to be able to select a random mii from my collection.

#first it will pick a random number between one and 20 to select wich page of miis to select from.
#then it will give me a 20 long string of random inputs of up, down, left, right witch the sum total will be the mii picked from the page.

#i will need the random library to generate random numbers and random choices from a list of directions.

#lets list out sudocode for the program:
#1. import random library
#2 define main function
    #2a generate a random number between 1 and 20 to select a page of miis
    #generate f string consiting of random input funtion
#3 random input function will generate a string of 20 random inputs of up, down, left, right
#if name is main call main function

import random

def main():
    page_number = random.randint(1, 20)
    random_inputs = "" #reset the random inputs string
    for i in range(20):
        random_inputs += random.choice(["up", "down", "left", "right"]) + " "
    print(f"Page number: {page_number}\nRandom inputs: {random_inputs.strip()}")

if __name__ == "__main__":
    main()

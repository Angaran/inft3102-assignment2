
# Assignment 3
 For this Assignment I decided on building upon my Assignment 2 project and continuing my project that was built on Next.js and Contentful by adding a few serverless function services such as the random tech fact, and random quote function. My requirements for this assignment was to add Serverless Functions, Asynchronous Programming, Dynamic Content Handling, as well as State Management

# Serverless Functions
All of my serverless functions are inside the /pages/api/ folder in my project. They will only run when called and they don't require managing a backend server and they automatically scale.

Some of the functions that I added include /api/randomTech which returns a random technology fact when the button is pressed as well as /api/randomQuote this returns a random quote from a list of quotes. I decided to use serverless functions becuase they allow me to fetch real time data or dynamic data and they require no server maintenance. They also only load when called so this will reduce cost and computation resources. They also helped me implement the dynamic content and async programming requirement for this project

# Async Programming
For asynchronous programming I used both async and await for client side fetching as well as server-side fetching. I sued client side fetching to fetch the randomTech facts and I used Server-side fetching to fetch data from Contentful


# Dynamic Content Handling
My project has two types of dynamic content. The first type being blog posts which are from the Contentful CMS and the Client-side dynamic content which is used for the quotes as well as the tech facts which are loaded when the user presses a button.

# State Management
For the state management requirement I used the useState hook to store and update the dynamic UI data. This allows us to have Instant UI updates after fetching the data as well as smooth user interactions.

# Project Maintenance
### Updating Content
Log into Contentful to edit posts, tags, and fields
Changes will automatically appear because of server-side rendering

### Adding new serverless function
Create a new file under the /pages/api folder
Export a default function with (req, res)
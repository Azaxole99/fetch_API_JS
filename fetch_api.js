// TODO: Store the API's base URL in a constant

const url = 'https://matthew-dean-brown.github.io/lifechoices_api/';

// TODO: Use fetch() with .then() to get all books and log them to the console

fetch(url)
.then(res => res.json())
.then(data => {
  console.log(data.books);
  
});

// TODO: Rewrite the same request as an async function using async/await

async function viewBooks(){
  let res = await fetch(url)
  let data = await res.json()
  console.log(data.books);
  
    return data;
  
}
document.addEventListener('DOMContentLoaded', async () => {
  let data = [];
  try {
    data = await viewBooks();
  } catch (e) {
    console.log('Error!');
    console.log(e);
  }
});
// TODO: Fetch a single book by its id and log its title and year using a template literal


async function getSingleBook(id) {
  const response = await fetch(url); 
  const data = await response.json();
  
  
  const book = data.books.find(b => b.id === id);
  
  if (book) {
    console.log(`Title: ${book.title}, Year: ${book.year}`);
  } else {
    console.log(`Book with ID ${id} not found.`);
  }
}

getSingleBook(9);

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)


async function errorHandling() {
  const invalidUrl = `${url}books/999`;
  const response = await fetch(invalidUrl);

  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`);
  }

  const data = await response.json();
  return data;
}


errorHandling();

// TODO: Wrap your requests in try...catch and log a friendly error message

async function friendlyError() {
  try {
    await errorHandling();
  } catch (error) {
    console.log("Oops! Something went wrong while fetching the data:", error.message);
  }
}

friendlyError();

// TODO: Fetch the authors and the members at the same time using Promise.all()

async function fetchObject() {
  try {
    
    const [authorsResponse, membersResponse] = await Promise.all([
      fetch(url),
      fetch(url)
    ]);

    if (!authorsResponse.ok || !membersResponse.ok) {
      throw new Error('One or more requests failed');
    }

    const [authorsData, membersData] = await Promise.all([
      authorsResponse.json(),
      membersResponse.json()
    ]);

    console.log('Authors:', authorsData.authors);
    console.log('Members:', membersData.members);
  } catch (error) {
    console.log('Error fetching multiple resources:', error.message);
  }
}

fetchObject();
/*
Promises
  a. Make your own interface to create tabs and display usernames by requesting users from the link below using Ajax ES6 fetch function: 
    https://jsonplaceholder.typicode.com/users
Note: handle the response with promises using then and catch methods.
*/

let header = document.getElementById('header');
let postsList = document.getElementById('posts');
let btns;
let id = 1;


fetch('https://jsonplaceholder.typicode.com/users').then((data) => {
  if (data) {
    return data.json();
  } else {
    throw ("Failed to get data!");
  }
}).then((data) => {
  if (data) {
    for (var el of data) {
      header.innerHTML += `<button data-id=${el.id} onclick='getPosts(this.dataset.id); active(this)'>${el.name}</button>`;
    }
    btns = document.getElementsByTagName('button');
    btns[0].classList.add('active');
    getPosts(1);
  } else {
    throw ("Failed to get data!");
  }
}).catch((e) => {
  alert(e);
});

function active(obj) {
  for (let btn of btns) {
    btn.classList.remove('active');
  }
  obj.classList.add('active');
}

function getPosts(id) {
  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then((posts) => {
    if (posts) {
      return posts.json();
    } else {
      throw ("Failed to load posts!");
    }
  }).then((posts) => {
    if (posts) {
      postsList.innerHTML = '';
      for (var post of posts) {
        postsList.innerHTML += `<li>${post.title}</li>`;
      }
    } else {
      throw ("Failed to load posts!");
    }
  }).catch((e) => {
    alert(e);
  });
}




/*
2) iterabtor
Create an iterable object by implementing @@iterator method i.e. Symbol.iterator, so that you can use for..of and retrieve its properties. retrieving the object properties and its values.
*/

var object = {
  name: 'MR',
  age: 25,
  muslim: true
}

function getPropertiesAndValues() {
  let keyValuePairs = Object.entries(this);
  let i = -1;
  return {
    next: function() {
      i++;
      if (i < keyValuePairs.length) {
        return {
          value: keyValuePairs[i],
          done: false
        }
      } else {
        return {
          value: undefined,
          done: true
        }
      }
    }
  }
}

object[Symbol.iterator] = getPropertiesAndValues;

for (var key of object) {
  console.log(key);
}

var anotherObject = {
  name: "M",
  age: 25
}

for (var key in anotherObject) {
  console.log(key);
}

for (var key of anotherObject) {
  console.log(key);
}
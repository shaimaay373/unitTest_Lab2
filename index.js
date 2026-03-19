
export const getPosts =async()=>{
     const response = await fetch('https://jsonplaceholder.typicode.com/posts');
     if(!response.ok){
        throw new Error("Network error")
     }
     return await response.json();
};
//////////////////////////////////////////////\
//task2
export class MathUtils {

  sum(n1, n2) {
    return n1 + n2;
  }

  substract(n1, n2) {
    return n1 - n2;
  }

  multiply(n1, n2) {
    return n1 * n2;
  }

  divide(n1, n2) {
    return n1 / n2;
  }

  average(n1, n2) {
    return (n1 + n2) / 2;
  }

  factorial(n) {
    if (n < 0) {
      throw new Error("There is no factorial for negative numbers");
    }
    if (n === 0 || n === 1) return 1;
    return n * this.factorial(n - 1);
  }

  checkPositivity(n) {
    return n >= 0;
  }
}
///////////////////////////////////////////////////////
export const obj = {
  hello() {
    return "hello";
  },
  world() {
    return "world";
  }
};

export function sayHelloWorld(x) {
  return x.hello() + " " + x.world();
}

export function doSomeThingLater(callback) {
  setTimeout(() => {
    callback(12345);
  }, 1000);
}
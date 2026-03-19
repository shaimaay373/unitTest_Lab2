import { expect } from "chai";
import { getPosts, MathUtils, obj, sayHelloWorld, doSomeThingLater } from "../index.js";


// ============ Task 1 - Fetch ============

describe("getPosts", function () {

  this.timeout(15000); 

  let data;

  
  before(async function () {
    data = await getPosts();
  });

  it("should return an array", function () {
    expect(data).to.be.an("array");
  });

  it("should return 100 posts", function () {
    expect(data).to.have.lengthOf(100);
  });

  it("each post should have correct properties", function () {
    expect(data[0]).to.include.keys("id", "title", "body", "userId");
  });

});
// ============ Task 2 - MathUtils ============
describe("MathUtils", function () {
  let math;

  beforeEach(function () {
    math = new MathUtils();
  });

  describe("sum", function () {
    it("should return 5 for 2 + 3", function () {
      expect(math.sum(2, 3)).to.equal(5);
    });
    it("should return 0 for -2 + 2", function () {
      expect(math.sum(-2, 2)).to.equal(0);
    });
  });

  describe("substract", function () {
    it("should return 1 for 3 - 2", function () {
      expect(math.substract(3, 2)).to.equal(1);
    });
    it("should return -1 for 2 - 3", function () {
      expect(math.substract(2, 3)).to.equal(-1);
    });
  });

  describe("multiply", function () {
    it("should return 6 for 2 * 3", function () {
      expect(math.multiply(2, 3)).to.equal(6);
    });
    it("should return 0 when multiplying by 0", function () {
      expect(math.multiply(5, 0)).to.equal(0);
    });
  });

  describe("divide", function () {
    it("should return 2 for 6 / 3", function () {
      expect(math.divide(6, 3)).to.equal(2);
    });
    it("should return Infinity when dividing by 0", function () {
      expect(math.divide(5, 0)).to.equal(Infinity);
    });
  });

  describe("average", function () {
    it("should return 4 for average of 3 and 5", function () {
      expect(math.average(3, 5)).to.equal(4);
    });
  });

  describe("factorial", function () {
    it("should return 1 for factorial of 0", function () {
      expect(math.factorial(0)).to.equal(1);
    });
    it("should return 1 for factorial of 1", function () {
      expect(math.factorial(1)).to.equal(1);
    });
    it("should return 120 for factorial of 5", function () {
      expect(math.factorial(5)).to.equal(120);
    });
    it("should throw error for negative numbers", function () {
      expect(() => math.factorial(-1)).to.throw("There is no factorial for negative numbers");
    });
  });

  describe("checkPositivity", function () {
    it("should return true for positive number", function () {
      expect(math.checkPositivity(5)).to.equal(true);
    });
    it("should return false for negative number", function () {
      expect(math.checkPositivity(-3)).to.equal(false);
    });
    it("should return true for zero", function () {
      expect(math.checkPositivity(0)).to.equal(true);
    });
  });
});

// ============ Task 3 - obj & sayHelloWorld ============
describe("obj", function () {
  it("hello() should return 'hello'", function () {
    expect(obj.hello()).to.equal("hello");
  });
  it("world() should return 'world'", function () {
    expect(obj.world()).to.equal("world");
  });
});

describe("sayHelloWorld", function () {
  it("should return 'hello world'", function () {
    expect(sayHelloWorld(obj)).to.equal("hello world");
  });
});

// ============ Task 4 - doSomeThingLater ============
describe("doSomeThingLater", function () {
  this.timeout(3000);

  it("should call callback with 12345 using async/await", async function () {
    const result = await new Promise((resolve) => {
      doSomeThingLater((value) => resolve(value));
    });
    expect(result).to.equal(12345);
  });
});


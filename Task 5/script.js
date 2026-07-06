// Task 1 - Employee Login (Scope)

if (true) {

    // var variable
    var companyName = "Stackly IT";

    // let variable
    let employeeId = 101;

    // const variable
    const password = "abc123";

    // Print inside block
    console.log("Company Name :", companyName);
    console.log("Employee ID :", employeeId);
    console.log("Password :", password);
}

console.log("Outside Company Name :", companyName);




// Task 2 - ATM Machine (Hoisting)

console.log(accountBalance);

var accountBalance = 10000;

console.log(accountBalance);


let balance = 20000;

console.log(balance);


const amount = 30000;

console.log(amount);


// Task 3 - Named Function

function orderFood(foodName) {

    console.log("Order Placed :", foodName);

}

orderFood("Chicken Biryani");



// Task 4 - Anonymous Function

let updateStatus = function(status){

    console.log("Status Updated :", status);

};

updateStatus("Busy in Meeting");

// Task 5 - Arrow Function

let weather = (city, temperature) => {

    console.log(city + " Temperature is " + temperature + "°C");

};

weather("Chennai", 36);


// Task 6 - IIFE

(function () {

    console.log("Today's Offer");

    console.log("Flat 60% Discount");

})();

// Task 7 - Higher Order Function + Callback

function paymentSuccess() {

    console.log("Payment Successful");

}

function makePayment(callback) {

    console.log("Payment Processing...");

    callback();

}

makePayment(paymentSuccess);


// Task 8 - Generator Function

function* playlist() {

    yield "Video 1";

    yield "Video 2";

    yield "Video 3";

    yield "Video 4";

}

let videos = playlist();

console.log(videos.next().value);

console.log(videos.next().value);

console.log(videos.next().value);

console.log(videos.next().value);

if (videos.next().done) {

    console.log("Playlist Completed");

}



// Task 9 - Return Function

function calculateTotal() {

    return 485;

}

let totalMarks = calculateTotal();

console.log("Total Marks :", totalMarks);

// Task 10 - Shopping Cart

function cartTotal(price1, price2, price3) {

    return price1 + price2 + price3;

}

let totalAmount = cartTotal(1000, 500, 200);

console.log("Total Amount :", totalAmount);


// Task 11 - Salary Calculator (Uncurrying)

function salary(basic, hra, bonus) {

    let totalSalary = basic + hra + bonus;

    return totalSalary;

}

let result = salary(40000, 10000, 8000);

console.log("Total Salary :", result);


// Task 12 - Food Bill (Currying)

function foodBill(food) {

    return function (drinks) {

        return function (dessert) {

            return food + drinks + dessert;

        };

    };

}

let totalBill = foodBill(200)(100)(80);

console.log(totalBill);


// Task 13 - Generator Function

function* couponGenerator() {

    yield "WELCOME10";

    yield "SAVE20";

    yield "SUPER30";

    yield "MEGA50";

}

let coupon = couponGenerator();

console.log(coupon.next().value);

console.log(coupon.next().value);

console.log(coupon.next().value);

console.log(coupon.next().value);

if (coupon.next().done) {

    console.log("No More Coupons");

}



// Task 14 - Higher Order Function + Callback

function transactionSuccess() {

    console.log("Transaction Successful");

}

function withdraw(callback) {

    console.log("Processing...");

    callback();

}

withdraw(transactionSuccess);


// Task 15 - Employee Profile (Scope)

function employeeProfile() {

    if (true) {

        var company = "Stackly";

        let designation = "MERN Developer";

        const salary = 50000;

    }

    console.log(company);

    // console.log(designation);

    // console.log(salary);

}

employeeProfile();


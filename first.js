let prices = [250,645,300,900,50];

let i = 0;

for (let val of prices) {
    console.log(`Price at index ${i} is ${val}`);
    
    offer = val * 0.10;
    console.log(`Discount(10%) at index ${i} is ${offer}`);

    prices[i] -= offer;
    console.log(`Price after discount at index ${i} is ${prices[i]}`);
    i++;
}


const products = [
{
    id:1,
    name:"Laptop",
    price:50000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQukxejaOyWuK2hQNSXODgPrnle_xGHwVy6qPnjOhn_yQ&s"
},
{
    id:2,
    name:"Phone",
    price:200000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo1o7OmRHr9P6AzwjvXTGP-a2mxzBWsg9znUG1iBujfQ&s=10"
},
{
    id:3,
    name:"Headphones",
    price:3000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuPXfdtOY6odk_Gqy8lprsW9BZRCeJa3-0DmjVgrFqDQ&s=10"
},
{
    id:4,
    name:"Smart Watch",
    price:5000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIN66Aol7Ip6UVPmG-AX0la-uUR8t7UxohA53B07QQLA&s=10"
},
{
    id:5,
    name:"Speaker",
    price:2500,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-px6rq5Dj6BsoYtOLZNjFm2CWDE4c_1kLUTzrPnqDlw&s=10"
},
{
    id:6,
    name:"Camera",
    price:35000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQil7FUdxfAnBhbkSU2fqqbqmGUerTJowkmUal5kBVlWg&s=10"
},
{
    id:7,
    name:"Monitor",
    price:22000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS14XFsqvF-Vo5ooRCR6O5hBWKTLfD1ADw_ZEZQ_pYMBQ&s=10"
},
{
    id:8,
    name:"Keyboard",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPr3_TsPwAS6A09XSuMy4wJSwCT41bZ7tAO45CkGrG-Q&s=10"
},
{
    id:9,
    name:"Mouse",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQExok4bqclt5IIDNL81_Ny575GPp7MFMzyDANT-G5j7w&s=10"
},
{
    id:10,
    name:"Pendrive",
    price:1500,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8XlOauKggaoqQRWHmu-uTf4B65Il34lH1AZJnnKzuow&s=10"
},
{
    id:11,
    name:"Tv",
    price:20000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz5NX4zbO4OkE0GxbFIRTsADcXjkeVwOXT5Oz0TAzlTA&s=10"
},
{
    id:12,
    name:"Remote",
    price:500,
    image:"https://t4.ftcdn.net/jpg/01/10/14/07/360_F_110140795_VgqiyKggb6wbC5A7ZfdyIuZdQHMev68G.jpg"
},
{
    id:13,
    name:"Tablet",
    price:20000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR4Tn5u9r-wea-QxiLtUepqcwvr6W0OsugscpgQIYPGA&s=10"
},
{
    id:14,
    name:"Powerbank",
    price:2000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRICTP_dxxItFx7Ubi3J4n6n88VYRz_3cMY1i_xFw0Nw&s=10"
},
{
    id:15,
    name:"charger",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTheVN6JiHhCxjn-3wsuHd_CCWm2aCDqWw1hUlkEepeIg&s=10"
},
{
    id:16,
    name:"Printer",
    price:15000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUQQ6DP3kJ2y0qEPE5RwGeKRmvciQ2bOg4StH2JvgXwg&s=10"
},
{
    id:17,
    name:"Router",
    price:2500,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ZKeKTWGYhDWDqWuOuDN-sFY3yQkMxK4SAl7PTxhBTw&s=10"
},
{
    id:18,
    name:"Blutooth",
    price:5000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5WsHsYajodeT_SjyFhD7GrbeI3_qKWiw5Qs4ficvXZw&s=10"
},
{
    id:19,
    name:"Gaming hub",
    price:1400,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnMIxBeqqzMKL3V9fgzxU04rJMjfryK6Q1ZGLKK7SiaA&s=10"
},
{
    id:20,
    name:"SmartDiveces",
    price:10000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2DIKRz1Ra5MBuCyTZEGBDJcCWC67abgb6qi2Jf2n39g&s=10"
},
{
    id:21,
    name:"Earpods",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4pqSnzQEkR9v8XfuSjO6cAGzSEbOLxC4J8n4jkC_DJQ&s=10"
},
{
    id:22,
    name:"memorycard",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn6tiJ7tZFhp6-u2CD122Fz7zvSs7NrjTNuJWqRE2Kxw&s=10"
},
{
    id:23,
    name:"projector",
    price:10000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKHeZS5ZCyaCnwP1t0zD4dCMYD7m6o5f9n9TAgnJ2Z7Q&s=10"
},
{
    id:24,
    name:"CPU",
    price:30000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBGfnUJwCocqcDu6MIXSx_qj4QPxUVpAT30VRlD0MzFw&s=10"
},
];
const productDiv = document.getElementById("products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

products.map((product)=>{
    productDiv.innerHTML +=`
    <div class="card">
    <img src="${product.image}">
    <h2>${product.name}</h2>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${product.id})">
    Add to cart
    </button>
    </div>
    `;
});

function addToCart(id){
    const product = products.find((item)=> item.id===id);
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("product added sucessfully");
}
function goToCart(){
    window.location.href="cart.html";
}
function logout(){
    window.location.href="index.html";
}
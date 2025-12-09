let adjectives = [
  "Amazing", "Crazy", "Fire", "Royal", "Golden", "Shiny", "Supreme", "Urban", "Classic", "Modern",
  "Happy", "Bright", "Bold", "Silent", "Magic", "Silver", "Majestic", "Rapid", "Prime", "Creative",
  "Elegant", "Dynamic", "Mighty", "Epic", "Lucky", "Smart", "Fusion", "Neon", "Vibrant", "Glorious",
  "NextGen", "Electric", "Alpha", "Beta", "Omega", "Power", "Turbo", "Rising", "Blazing", "Frozen",
  "Crystal", "Diamond", "Shadow", "Thunder", "Velocity", "Infinite", "Ultimate", "Superior", "Deluxe", "Essential"
];
let shopname = [
  "Engine", "Foods", "Garments", "Bazaar", "Mart", "Store", "Market", "Collections", "Cafe", "Bakery",
  "Drinks", "Snacks", "Electronics", "Tech", "Motors", "Hardware", "Homeware", "Essentials", "Boutique", "Studio",
  "Factory", "Works", "Designs", "Solutions", "Station", "Hub", "Corner", "Warehouse", "Shop", "Parlor",
  "Beauty", "Jewels", "Toys", "Sports", "Fitness", "Outfitters", "Footwear", "Decor", "Pharmacy", "Organic",
  "TeaHouse", "Stationery", "Fabrics", "CafeBar", "Drip", "Gear", "Devices", "Supplies", "Emporium", "Goods"
];
let lastname = [
  "Bros", "Limited", "Hub", "Company", "Enterprise", "Group", "Corporation", "Nation", "World", "House",
  "Point", "Center", "Valley", "Square", "Planet", "Zone", "Works", "Factory", "Studio", "Collective",
  "Crew", "Unit", "Network", "Squad", "League", "Circle", "Alliance", "Club", "Guild", "Kingdom",
  "Empire", "Arena", "Nation", "Authority", "Depot", "Solutions", "Ventures", "Innovations", "Partners", "Labs",
  "Dynamics", "Industries", "Syndicate", "Society", "Holdings", "Family", "Masters", "Experts", "Pros", "Team"
];

function randomNumberGenerator(max,min)
{
    number=Math.floor((Math.random() * (max-min+1)))+min;
    return number;
}


function getname()
{   
   let number1=randomNumberGenerator(49,0);
   let number2=randomNumberGenerator(49,0);
   let number3=randomNumberGenerator(49,0);

    let final_name=("The Name of the Business is "+adjectives[number1]+" "+shopname[number2]+" "+lastname[number3]);
    document.getElementById("result").innerHTML=final_name;
    console.log("Here is a random name for your Industry: " + final_name);
}
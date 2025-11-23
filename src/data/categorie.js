export const categories = [
  { id: 1, title: "Smartphone", image: "https://mymobile.pk/cdn/shop/files/large_apple-iphone-15-pro-max_4.jpg?v=1708206108" , price:1500,des:"Apple iPhone 15 Pro with A17 Bionic chip and 256GB storage."},
  { id: 2, title: "Laptop", image: "https://m.media-amazon.com/images/I/A1CE6jOdoRL.png", price: 1300,des:"Apple MacBook Air with M2 chip and 8GB RAM."},
  { id: 3, title: "Smartwatch", image: "https://xcessorieshub.com/wp-content/uploads/2023/07/pametni-sat-samsung-galaxy-watch-6-classic-sm-r950-43mm-blac-75384-sm-r950nzkaeue_1-1.webp", price:400 ,des:"Apple Watch Series 9 with fitness tracking and ECG"},
  { id: 4, title: "Headphones", image: "https://games4u.pk/cdn/shop/files/sony_headphone_10.jpg?v=1729879647" , price:300, des:"Sony noise-cancelling wireless headphones."},
  { id: 5, title: "Tablet", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh8gU2EZqLof7A3RHfbOJpSMCD_x9t6bdlGw&s" , price:600,des:"Apple iPad Air with M1 chip and 64GB storage."},
];

// Export only titles for filter
export const categoryTitles = categories.map((cat) => cat.title);

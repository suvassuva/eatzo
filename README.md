# Eatzo - Online Food Ordering Platform

A modern, full-featured food delivery web application built with React, Firebase, and Tailwind CSS.

## 🚀 Features

- **Firebase Authentication** - Secure user signup and login
- **Real-Time Database** - Firestore for restaurants, menus, carts, and orders
- **6 Restaurants** - Pizza Paradise, Burger King, Sushi World, Spice Hut, Taco Bell, Pasta House
- **25+ Food Items** - Diverse menu with images and descriptions
- **Shopping Cart** - Real-time cart sync across devices
- **Order Management** - Complete order history and tracking
- **Offers & Promotions** - Special deals with promo codes
- **Responsive Design** - Mobile-first, works on all devices

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite)
- **Styling**: Tailwind CSS v4
- **Backend**: Firebase (Auth + Firestore)
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **State Management**: React Context API

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/suvassuva/eatzo.git
cd eatzo
```

2. Install dependencies:
```bash
npm install
```

3. Set up Firebase:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Email/Password authentication
   - Create a Firestore database
   - Copy your Firebase config to `src/config/firebase.js`

4. Start the development server:
```bash
npm run dev
```

5. Upload restaurant data (first-time only):
   - Open the app in browser
   - Click "Upload Restaurant Data" button
   - Refresh the page

## 🔥 Firebase Setup

### Required Services:
- **Authentication**: Email/Password provider
- **Firestore Database**: Collections for restaurants, users, carts, orders

### Firestore Security Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /restaurants/{restaurant} {
      allow read: if true;
      match /menu/{menuItem} {
        allow read: if true;
      }
    }
    
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /carts/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /orders/{orderId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
    }
  }
}
```

## 📱 Usage

1. **Sign Up** - Create a new account
2. **Browse** - Explore restaurants and menus
3. **Order** - Add items to cart and checkout
4. **Track** - View order history in "My Orders"

## 🏗️ Project Structure

```
eatzo/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Route pages
│   ├── context/        # React Context (Auth, Cart)
│   ├── hooks/          # Custom React hooks
│   ├── config/         # Firebase configuration
│   ├── data/           # Static data
│   └── utils/          # Utility functions
├── public/             # Static assets
└── package.json
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ by [suvassuva](https://github.com/suvassuva)

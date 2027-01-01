const sampleProducts = [
    {
        title: "Pillar Candle",
        description: "Add warmth and elegance to your home with these beautifully crafted pillar candles. Featuring a timeless design, they create a cozy and relaxing atmosphere for any occasion. Perfect for home decoration, dinner settings, festive celebrations, meditation, or gifting. Their simple yet elegant appearance makes them a lovely addition to any space.",
        price: 200,
        category: "Pillar",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1537948756265-406a522f1a45?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Jar Candle",
        description: "Create a warm and cozy atmosphere with this beautifully designed jar candle. Encased in a stylish glass jar, it adds a touch of elegance to any room while filling your space with a soothing fragrance. Perfect for relaxation, self-care, home décor, special occasions, or gifting. A lovely combination of style, comfort, and fragrance!",
        price: 480,
        category: "Jar",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1612293905607-b003de9e54fb?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Tea light Candle",
        description: "Brighten up your surroundings with these elegant tea light candles. Their compact and versatile design makes them perfect for creating a warm, cozy and relaxing ambiance. Ideal for festive decorations, dinner tables, candle holders, spa settings, celebrations and special occasions. Add a soft, beautiful glow to every moment!",
        price: 100,
        category: "Tea Light",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1759414981143-809233429c1c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Rainbow Candle",
        description: "Add a splash of colour and creativity to your space with this beautiful rainbow candle. Featuring vibrant layers of colours and a unique design, it makes a charming decorative piece for your home. Perfect for birthday celebrations, festive decorations, gifting, or adding a playful touch to your room. A colourful little addition that brightens up every occasion!",
        price: 250,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1674812709772-74b34f2ad52b?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Bubble Candle",
        description: "Add a modern and stylish touch to your home with this adorable bubble candle. Featuring a unique geometric bubble design, it works beautifully as both a decorative accent and a statement piece. Perfect for bedroom décor, coffee tables, celebrations, and gifting. Its trendy aesthetic makes any space feel more elegant and charming!",
        price: 350,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1736235476500-806521a18d7f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Heart Bubble Candle",
        description: "Add a touch of love and elegance to your space with this adorable heart-shaped bubble candle. Featuring a unique bubble design with a charming heart silhouette, it makes a beautiful decorative accent for any room. Perfect for Valentine's Day, anniversaries, birthdays, romantic celebrations, or thoughtful gifting. A lovely way to make every moment special!",
        price: 369,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1674812709441-9973e24bbaf5?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Wine Candle",
        description: "Bring a touch of elegance and sophistication to your home with this uniquely designed wine-inspired candle. Its stylish appearance makes it a beautiful decorative accent for dining tables, cozy corners, celebrations, and special occasions. Perfect for home décor, romantic evenings, or gifting someone special. A creative blend of charm and luxury!",
        price: 100,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1605086554196-0e095d645908?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Coffee Candle",
        description: "Bring the warmth of your favourite coffee moments into your home with our adorable Coffee Candle. Designed with a charming coffee-inspired look, this unique candle adds a cozy café vibe and a touch of creativity to any space. Perfect for coffee lovers, desk décor, relaxing evenings, or gifting someone special.",
        price: 250,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1610410863509-aa6ee0b12d76?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Cake Candle",
        description: "Make every celebration extra special with our adorable Cake Candle. Inspired by the beauty of delicious desserts, this uniquely designed candle adds a playful and delightful touch to your décor. Its charming cake-inspired appearance makes it a perfect choice for birthday celebrations, party decorations, gifting, or adding a sweet accent to your space.",
        price: 200,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1551892644-51a6e2e8fc65?q=80&w=394&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Floating Jar Candle",
        description: "Create a dreamy and peaceful atmosphere with our beautiful Floating Jar Candle. Featuring a charming design that adds a soft, elegant glow to your surroundings, this candle is perfect for transforming ordinary spaces into cozy and inviting corners. Style it on your dining table, bedside, or living room for a touch of warmth and sophistication. Ideal for festive décor, romantic evenings, celebrations, and thoughtful gifting.",
        price: 480,
        category: "Jar",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1767986012136-74f61b77e241?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Ice Cream Candle",
        description: "Add a delightful twist to your home décor with our adorable Ice Cream Candle. Inspired by everyone's favourite frozen treat, this uniquely designed candle looks almost too cute to light! Its playful appearance brings a fun and colourful touch to any space. Perfect for birthday gifts, room décor, celebrations, or surprising someone special.",
        price: 100,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1643734408300-b1d869167f86?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Flower Jar Candle",
        description: "Bring the beauty of flowers and the warmth of candlelight together with our charming Flower Jar Candle. Beautifully presented in a stylish jar with delicate floral details, it adds a touch of elegance and freshness to your space. Perfect for bedroom décor, cozy evenings, special celebrations, or thoughtful gifting.",
        price: 399,
        category: "Jar",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1643734246311-054654319bac?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Mini Heart melt Candle",
        description: "Add a sprinkle of sweetness to your space with our adorable Mini Heart Melt Candle. Featuring a delicate heart-inspired design, this charming little candle brings a romantic and playful touch to any setting. Perfect for Valentine's Day, anniversaries, birthdays, thoughtful surprises, or simply adding a little love to your home décor.",
        price: 150,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1770697410572-847984a69a56?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Couples Candle",
        description: "Celebrate love and togetherness with our beautiful Couples Candle. Thoughtfully designed to add a romantic touch to your surroundings, this charming candle creates a warm and intimate atmosphere for special moments. Perfect for anniversaries, date nights, Valentine's Day, weddings, or as a heartfelt gift for someone you love.",
        price: 480,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1559532124-ceb46418da11?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Red Light Candle",
        description: "Add a vibrant touch of warmth and elegance to your space with our stunning Red Light Candle. Its rich red colour creates a beautiful visual statement, making it perfect for romantic evenings, festive celebrations, dinner table styling, and home décor. Whether you're creating a cozy atmosphere or looking for a thoughtful gift, this candle brings charm and sophistication to every occasion.",
        price: 150,
        category: "Decorative",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1522448746354-da4936934201?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    },
    {
        title: "Christmas Mug Candle",
        description: "Make your celebrations extra special with our charming Christmas Candle. Beautifully designed to capture the warmth and joy of the festive season, this candle adds a cozy, magical glow to your holiday décor. Perfect for decorating your Christmas table, styling your home, creating a festive atmosphere, or gifting your loved ones.",
        price: 200,
        category: "Gift",
        image: {
            filename: "productimage",
            url: "https://images.unsplash.com/photo-1765628710664-dbce4f4d45b5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        }
    }
];

module.exports = { data: sampleProducts };

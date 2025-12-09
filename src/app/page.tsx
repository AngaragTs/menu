"use client";

import React, { useState, useRef } from "react";

type Section = "starters" | "main" | "drinks";
type DrinkCategory = "beverages" | "alcohol";

export default function MenuPage() {
  const [activeSection, setActiveSection] = useState<Section>("starters");
  const [showDrinkMenu, setShowDrinkMenu] = useState(false);

  const beveragesRef = useRef<HTMLDivElement>(null);
  const alcoholRef = useRef<HTMLDivElement>(null);

  const goToDrinkCategory = (category: DrinkCategory) => {
    setActiveSection("drinks");
    setShowDrinkMenu(false);

    setTimeout(() => {
      if (category === "beverages") {
        beveragesRef.current?.scrollIntoView({ behavior: "smooth" });
      } else {
        alcoholRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🍽️ Bella Vita Restaurant</h1>

      {/* ---------- NAV ---------- */}
      <div style={styles.nav}>
        <NavButton
          label="Starters"
          active={activeSection === "starters"}
          onClick={() => {
            setActiveSection("starters");
            setShowDrinkMenu(false);
          }}
        />

        <NavButton
          label="Main Dishes"
          active={activeSection === "main"}
          onClick={() => {
            setActiveSection("main");
            setShowDrinkMenu(false);
          }}
        />

        {/* DRINKS WITH POPOVER */}
        <div style={{ position: "relative" }}>
          <NavButton
            label="Drinks ▾"
            active={activeSection === "drinks"}
            onClick={() => setShowDrinkMenu(!showDrinkMenu)}
          />

          {showDrinkMenu && (
            <div style={styles.popover}>
              <div
                style={styles.popoverItem}
                onClick={() => goToDrinkCategory("beverages")}
              >
                🥤 Beverages
              </div>
              <div
                style={styles.popoverItem}
                onClick={() => goToDrinkCategory("alcohol")}
              >
                🍷 Alcoholic Drinks
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ---------- STARTERS ---------- */}
      {activeSection === "starters" && (
        <>
          <h2 style={styles.sectionTitle}>Starters</h2>
          <div style={styles.grid}>
            <MenuItem name="Bruschetta" price="$6" image="/foods/bruschetta.jpg" ingredients={["Toasted bread", "Tomatoes", "Basil", "Garlic"]} />
            <MenuItem name="Garlic Parmesan Fries" price="$5" image="/foods/fries.jpg" ingredients={["Crispy potatoes", "Parmesan", "Parsley"]} />
          </div>
        </>
      )}

      {/* ---------- MAIN ---------- */}
      {activeSection === "main" && (
        <>
          <h2 style={styles.sectionTitle}>Main Dishes</h2>
          <div style={styles.grid}>
            <MenuItem name="Margherita Pizza" price="$12" image="/foods/pizza.jpg" ingredients={["Mozzarella", "Basil", "Tomato sauce"]} />
            <MenuItem name="Pasta Alfredo" price="$14" image="/foods/alfredo.jpg" ingredients={["Cream", "Parmesan", "Fettuccine"]} />
          </div>
        </>
      )}

      {/* ---------- DRINKS ---------- */}
      {activeSection === "drinks" && (
        <>
          <h2 style={styles.sectionTitle}>Drinks</h2>

          <div ref={beveragesRef}>
            <h3 style={styles.subSectionTitle}>🥤 Beverages</h3>
            <div style={styles.grid}>
              <MenuItem name="Lemonade" price="$3" image="/foods/lemonade.jpg" ingredients={["Lemon", "Sugar", "Water"]} />
              <MenuItem name="Iced Tea" price="$3" image="/foods/tea.jpg" ingredients={["Black tea", "Ice", "Lemon"]} />
            </div>
          </div>

          <div ref={alcoholRef}>
            <h3 style={styles.subSectionTitle}>🍷 Alcoholic Drinks</h3>
            <div style={styles.grid}>
              <MenuItem name="Red Wine" price="$8" image="/foods/wine.jpg" ingredients={["House selection"]} />
              <MenuItem name="Craft Beer" price="$6" image="/foods/beer.jpg" ingredients={["Locally brewed"]} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function NavButton({ label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.navButton,
        backgroundColor: active ? "#DCC387" : "transparent",
        color: active ? "#59423A" : "#DCC387",
      }}
    >
      {label}
    </button>
  );
}

function MenuItem({ name, price, image, ingredients }: any) {
  return (
    <div style={styles.card}>
      <img src={image} style={styles.image} alt={name} />
      <h3 style={styles.foodName}>
        {name} <span style={styles.price}>{price}</span>
      </h3>
      <ul style={styles.ingredients}>
        {ingredients.map((i: string, idx: number) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles: any = {
  page: {
    backgroundColor: "#59423A",
    color: "#DCC387",
    padding: 20,
    minHeight: "100vh",
  },
  title: { textAlign: "center", marginBottom: 20 },
  nav: { display: "flex", justifyContent: "center", gap: 10, marginBottom: 25 },
  navButton: {
    border: "2px solid #DCC387",
    borderRadius: 20,
    padding: "8px 16px",
    cursor: "pointer",
  },
  popover: {
    position: "absolute",
    top: "45px",
    right: 0,
    backgroundColor: "#7A5F54",
    borderRadius: 10,
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    overflow: "hidden",
    zIndex: 10,
  },
  popoverItem: {
    padding: "10px 16px",
    cursor: "pointer",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  sectionTitle: {
    fontSize: 24,
    borderBottom: "2px solid #DCC387",
    marginBottom: 15,
  },
  subSectionTitle: { marginTop: 20, marginBottom: 10 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))", gap: 16 },
  card: { backgroundColor: "#7A5F54", padding: 12, borderRadius: 12 },
  image: { width: "100%", height: 140, objectFit: "cover", borderRadius: 8 },
  foodName: { marginTop: 10 },
  price: { float: "right" },
  ingredients: { paddingLeft: 18, fontSize: 14 },
};

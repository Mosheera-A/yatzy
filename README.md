Yatzy Game – Lab 05

##  1. Overview of the Game

The **Yatzy Game** is a classic dice game where the goal is to roll specific combinations to score points.  
Each turn, the player can roll up to five dice and decide which dice to keep or re-roll to aim for higher scoring combinations.  

Common categories include:
- Ones, Twos, Threes (sum of that face value)
- Full House
- Small Straight
- Large Straight
- Yatzy (five of a kind)

The player records their best score in each category, and the game continues until all categories are filled.

---

##  2. Design System Documentation

### Color Palette
| Usage               | Color Name        | HEX        |
|----------------------|-------------------|------------|
| Background           | Soft Pink         | `#FFC0CB`  |
| Primary Text         | Dark Red          | `#8B0000`  |
| Buttons (Accent)     | Bright Yellow     | `#FFD700`  |
| Dice Background      | White             | `#FFFFFF`  |
| Scoreboard BG        | Light Pink        | `#FFE4E1`  |

### Fonts
- **Headings:** Montserrat (Bold)
- **Body Text:** Open Sans (Regular)

**Rationale:**  
The **soft pink** background creates a playful and light mood, while the **dark red** provides strong contrast for readability.  
The yellow accent makes buttons visually pop. Montserrat adds structure to titles, and Open Sans keeps body text clean and modern.

---

##3. Dice Design

- **Size:** `100px x 100px`
- **Shape:** Rounded corners (`border-radius: 15px`)
- **Color:** White background with dark red pips
- **Hover Effect:** Slight scale-up animation to give a playful interaction
- **Symbol:** Unicode dice icons (⚀ ⚁ ⚂ ⚃ ⚄ ⚅)


---

## 4. Game Mock-ups

The mock-up is implemented with **HTML and CSS** and includes:
- A **title** for the game
- A **dice section** with 5 dice
- A **“Roll Dice” button**
- A **scoreboard** to display categories and scores
- A **split screen layout**:
  - Left side: Dice and button
  - Right side: Scoreboard


## 5. Additional Documentation

- **Layout Flow:**  
  - Header (Game Title)  
  - Split screen layout with dice section and scoreboard
  - Responsive design: switches to vertical layout on small screens

- **User Interactions:**  
  - Hover over dice → scale up animation
  - Click “Roll Dice” → triggers dice roll (future functionality)
  - Interactive scoreboard planned for later iterations

- **Design Choices:**  
  - Clean and minimal structure for easy UI updates later  
  - Strong visual hierarchy using colors and font weight  
  - Responsive design to support desktop and mobile users

---

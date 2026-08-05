import re

filepath = r"c:\Users\Juand\Documents\A-DESKTOP\MotoGonpaz\bebidas.html"
with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

new_drinks = """      const DRINKS = [
        {
          n: "Malta Polar", cat: "malta", size: "300ml", usd: "1,50", bs: "54,63", desc: "Malta venezolana de siempre", img: "img/bebidas/MALTA_BOMBITA.jpg", top: false,
        },
        {
          n: "Frescolita", cat: "refresco", size: "300ml", usd: "1,20", bs: "43,70", desc: "Sabor a cola roja único de Venezuela", img: "img/bebidas/FRESCOLITA.jpg", top: false,
        },
        {
          n: "Coca-Cola 350ml", cat: "refresco", size: "350ml", usd: "1,30", bs: "47,35", desc: "Clásica del centro", img: "img/bebidas/COCA_350ML.jpg", top: false,
        },
        {
          n: "Coca-Cola 1.25L", cat: "refresco", size: "1.25L", usd: "1,80", bs: "65,56", desc: "La original de siempre", img: "img/bebidas/COCA_1.25.jpg", top: true,
        },
        {
          n: "Coca-Cola 1.5L", cat: "refresco", size: "1.5L", usd: "2,80", bs: "101,98", desc: "Tamaño familiar", img: "img/bebidas/COCA_1.5.jpg", top: false,
        },
        {
          n: "Coca-Cola Lata", cat: "refresco", size: "355ml", usd: "1,50", bs: "54,63", desc: "Clásica en lata", img: "img/bebidas/COCA_LATA.JPG", top: false,
        },
        {
          n: "Pepsi 2L", cat: "refresco", size: "2L", usd: "3,00", bs: "109,26", desc: "Refrescante formato grande", img: "img/bebidas/PEPSI2L.JPG", top: true,
        },
        {
          n: "Pepsi Lata", cat: "refresco", size: "355ml", usd: "1,50", bs: "54,63", desc: "Sabor audaz en lata", img: "img/bebidas/PEPSI_LATA.JPG", top: false,
        },
        {
          n: "Drink Cola", cat: "refresco", size: "1.5L", usd: "1,80", bs: "65,56", desc: "Económica formato familiar", img: "img/bebidas/DRINKCOLA.JPG", top: false,
        },
        {
          n: "7UP", cat: "refresco", size: "1.5L", usd: "2,00", bs: "72,84", desc: "Limonada espumante", img: "img/bebidas/7UP.JPG", top: false,
        },
        {
          n: "Hit de Uva", cat: "refresco", size: "1.5L", usd: "2,20", bs: "80,12", desc: "Sabor a uva intenso", img: "img/bebidas/UVITA.JPG", top: false,
        },
        {
          n: "Golden de Manzana", cat: "refresco", size: "1.5L", usd: "2,20", bs: "80,12", desc: "Dulce sabor a manzana", img: "img/bebidas/MANZANA.JPG", top: true,
        },
        {
          n: "Fanta Toronja", cat: "refresco", size: "1.5L", usd: "1,60", bs: "58,27", desc: "Toronja burbujeante", img: "img/bebidas/FANTA_TORONJA.jpg", top: false,
        },
        {
          n: "Fanta Naranja", cat: "refresco", size: "400ml", usd: "1,60", bs: "58,27", desc: "Naranja efervescente", img: "img/bebidas/FANTA_NARANJA.jpg", top: false,
        },
        {
          n: "Gatorade", cat: "hidratante", size: "500ml", usd: "2,20", bs: "80,12", desc: "Electrolitos para recuperar", img: "img/bebidas/GATORADE.jpg", top: true,
        },
        {
          n: "Lipton Durazno", cat: "hidratante", size: "500ml", usd: "1,80", bs: "65,56", desc: "Té frío con durazno natural", img: "img/bebidas/LIPTON_DURAZNO.jpg", top: false,
        },
        {
          n: "Lipton Limón", cat: "hidratante", size: "500ml", usd: "1,80", bs: "65,56", desc: "Té frío con toque de limón", img: "img/bebidas/LIPTON_LIMON.jpg", top: false,
        },
        {
          n: "Agua Mineral", cat: "natural", size: "500ml", usd: "0,80", bs: "29,14", desc: "Agua pura de manantial", img: "img/bebidas/NEVADA.jpg", top: false,
        },
        {
          n: "Agua Mineral", cat: "natural", size: "1.5L", usd: "1,20", bs: "43,70", desc: "Gran formato hidratante", img: "img/bebidas/AGUA_NEVADA.jpg", top: false,
        },
        {
          n: "Jugo Natural del Día", cat: "natural", size: "500ml", usd: "1,50", bs: "54,63", desc: "Fruta fresca exprimida aquí", img: "img/bebidas/JUGO_VALLE.jpg", top: true,
        },
      ];"""

# Replace everything from `const DRINKS = [` up to `];`
new_content = re.sub(r'const DRINKS = \[\s*\{.*?\}\s*,\s*\];', new_drinks, content, flags=re.DOTALL)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(new_content)

print("Done replacing.")

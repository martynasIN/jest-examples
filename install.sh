#!/bin/bash

# Jest Unit Testing Pamokos diegimo skriptas

echo "🚀 Pradedamas Jest Unit Testing pamokos diegimas..."

# Patikriname ar yra Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js nerastas. Prašome įdiegti Node.js prieš tęsiant."
    exit 1
fi

# Patikriname ar yra npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm nerastas. Prašome įdiegti npm prieš tęsiant."
    exit 1
fi

echo "✅ Node.js ir npm rasti"
echo "📦 Node.js versija: $(node --version)"
echo "📦 npm versija: $(npm --version)"

# Įdiegiame priklausomybes
echo "📦 Įdiegiamos priklausomybės..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Priklausomybės sėkmingai įdiegtos"
else
    echo "❌ Klaida įdiegiant priklausomybes"
    exit 1
fi

# Patikriname ar testai veikia
echo "🧪 Patikriname ar testai veikia..."

# Testuojame basics
echo "📚 Testuojame basics..."
npm test 01-basics

if [ $? -eq 0 ]; then
    echo "✅ Basics testai sėkmingi"
else
    echo "❌ Basics testai nepavyko"
fi

# Testuojame JS DOM
echo "🌐 Testuojame JS DOM..."
npm test 02-js-dom

if [ $? -eq 0 ]; then
    echo "✅ JS DOM testai sėkmingi"
else
    echo "❌ JS DOM testai nepavyko"
fi

# Testuojame React
echo "⚛️ Testuojame React..."
npm test 03-react

if [ $? -eq 0 ]; then
    echo "✅ React testai sėkmingi"
else
    echo "❌ React testai nepavyko"
fi

echo ""
echo "🎉 Jest Unit Testing pamoka sėkmingai įdiegta!"
echo ""
echo "📚 Kaip naudoti:"
echo "  • Visi testai: npm test"
echo "  • Basics: npm test 01-basics"
echo "  • JS DOM: npm test 02-js-dom"
echo "  • React: npm test 03-react"
echo "  • Testai su stebėjimu: npm run test:watch"
echo ""
echo "📖 Dokumentacija: README.md"
echo "�� Sėkmės mokantis!"

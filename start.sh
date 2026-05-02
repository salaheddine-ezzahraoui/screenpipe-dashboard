#!/bin/bash
cd ~/PROJECT-GITHUB/screenpipe-dashboard

echo "🛑 Arrêt des anciens processus..."
pkill -f "node.*server.js" 2>/dev/null
pkill -f "vite" 2>/dev/null
sleep 1

echo "🚀 Démarrage du serveur backend (port 3001)..."
(cd server && node server.js > /tmp/screenpipe-server.log 2>&1) &
sleep 2

echo "🎨 Démarrage du frontend (port 5173)..."
(npm run dev > /tmp/screenpipe-frontend.log 2>&1) &

sleep 3

echo ""
echo "✅ Vérification des services..."
echo "--------------------------------"
echo "Backend (API):"
curl -s http://localhost:3001/api/stats
echo ""
echo "Frontend:"
curl -s http://localhost:5173 2>/dev/null | grep -o "<title>.*</title>"
echo ""
echo "--------------------------------"
echo "🌐 Dashboard: http://localhost:5173"
echo "📹 API: http://localhost:3001"
echo ""
echo "Logs:"
echo "  Backend: /tmp/screenpipe-server.log"
echo "  Frontend: /tmp/screenpipe-frontend.log"
echo ""
echo "Pour arrêter: pkill -f 'node.*server.js' && pkill -f 'vite'"

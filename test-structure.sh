#!/bin/bash
# Test script to verify all slide components are properly organized

echo "Testing presentation structure..."

# Check if all section folders exist
for i in {1..6}; do
  case $i in
    1) section="1-introduction" ;;
    2) section="2-etat-art-methodologie" ;;
    3) section="3-conception-architecture" ;;
    4) section="4-implementation-ia" ;;
    5) section="5-resultats-validation" ;;
    6) section="6-conclusion-perspectives" ;;
  esac
  
  if [ -d "src/components/slides/$section" ]; then
    echo "✓ Section $i ($section) folder exists"
  else
    echo "✗ Section $i ($section) folder missing"
  fi
done

echo ""
echo "Structure verification complete. Ready to test presentation!"
echo ""
echo "To run the presentation:"
echo "1. npm install"
echo "2. npm run dev"
echo "3. Open http://localhost:3000"
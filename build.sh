#!/bin/bash

convert() {
    cd md2html
    uv run md2html -p ../artefacts -o ../portfolio/src/blogposts || return 1
    echo "Converted from MD to TSX"
}

main() {
    convert || return 1
}

main

const colorData = [
    {
        category: "Basic Colors",
        colors: [
            { name: "Red", hex: "#FF0000", rgb: "rgb(255, 0, 0)" },
            { name: "Green", hex: "#00FF00", rgb: "rgb(0, 255, 0)" },
            { name: "Blue", hex: "#0000FF", rgb: "rgb(0, 0, 255)" },
            { name: "Yellow", hex: "#FFFF00", rgb: "rgb(255, 255, 0)" },
            { name: "Black", hex: "#000000", rgb: "rgb(0, 0, 0)" },
            { name: "White", hex: "#FFFFFF", rgb: "rgb(255, 255, 255)" }
        ]
    },
    {
        category: "Pastel Colors",
        colors: [
            { name: "Pastel Pink", hex: "#FFD1DC", rgb: "rgb(255, 209, 220)" },
            { name: "Pastel Blue", hex: "#AEC6CF", rgb: "rgb(174, 198, 207)" },
            { name: "Pastel Green", hex: "#B5EAD7", rgb: "rgb(181, 234, 215)" },
            { name: "Pastel Purple", hex: "#C9C9FF", rgb: "rgb(201, 201, 255)" },
            { name: "Pastel Yellow", hex: "#FFFAA0", rgb: "rgb(255, 250, 160)" },
            { name: "Pastel Orange", hex: "#FFD8B1", rgb: "rgb(255, 216, 177)" }
        ]
    },
    {
        category: "Warm Colors",
        colors: [
            { name: "Dark Red", hex: "#8B0000", rgb: "rgb(139, 0, 0)" },
            { name: "Orange", hex: "#FFA500", rgb: "rgb(255, 165, 0)" },
            { name: "Gold", hex: "#FFD700", rgb: "rgb(255, 215, 0)" },
            { name: "Dark Orange", hex: "#FF8C00", rgb: "rgb(255, 140, 0)" },
            { name: "Brown", hex: "#A52A2A", rgb: "rgb(165, 42, 42)" }
        ]
    },
    {
        category: "Cool Colors",
        colors: [
            { name: "Navy Blue", hex: "#000080", rgb: "rgb(0, 0, 128)" },
            { name: "Cyan", hex: "#00FFFF", rgb: "rgb(0, 255, 255)" },
            { name: "Light Blue", hex: "#ADD8E6", rgb: "rgb(173, 216, 230)" },
            { name: "Dark Green", hex: "#006400", rgb: "rgb(0, 100, 0)" },
            { name: "Sky Blue", hex: "#1E90FF", rgb: "rgb(30, 144, 255)" }
        ]
    }
];

const predefinedPalettes = [
    {
        name: "Ocean Breeze",
        colors: ["#1a535c", "#4ecdc4", "#f7fff7", "#ff6b6b", "#ffe66d"]
    },
    {
        name: "Sunset Vibes",
        colors: ["#ff9a8b", "#ff6b6b", "#ff8e53", "#ffca3a", "#8ac926"]
    },
    {
        name: "Forest Magic",
        colors: ["#2d6a4f", "#40916c", "#52b788", "#74c69d", "#95d5b2"]
    },
    {
        name: "Purple Dream",
        colors: ["#5a189a", "#7b2cbf", "#9d4edd", "#c77dff", "#e0aaff"]
    }
];

let currentState = {
    currentTheme: 'light'
};

document.addEventListener('DOMContentLoaded', function() {
    initializeColorPicker();
    initializeContrastCalculator();
    initializeGradientGenerator();
    renderColorCategories(colorData);
    renderColorPalettes();
    setupEventListeners();
    updateTheme();
});

function initializeColorPicker() {
    const colorPicker = document.getElementById('colorPicker');
    
    colorPicker.addEventListener('input', function(e) {
        const color = e.target.value;
        updateColorDisplay(color);
        updateSlidersFromHex(color);
    });

    ['redSlider', 'greenSlider', 'blueSlider'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateColorFromSliders);
    });
}

function updateColorDisplay(hexColor) {
    const selectedColor = document.getElementById('selectedColor');
    const hexCode = document.getElementById('hexCode');
    const rgbCode = document.getElementById('rgbCode');
    const hslCode = document.getElementById('hslCode');
    const colorPicker = document.getElementById('colorPicker');

    selectedColor.style.backgroundColor = hexColor;
    colorPicker.value = hexColor;
    
    hexCode.textContent = hexColor.toUpperCase();
    
    const rgb = hexToRgb(hexColor);
    rgbCode.textContent = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
    
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    hslCode.textContent = `hsl(${Math.round(hsl.h)}, ${Math.round(hsl.s)}%, ${Math.round(hsl.l)}%)`;
}

function updateSlidersFromHex(hexColor) {
    const rgb = hexToRgb(hexColor);
    document.getElementById('redSlider').value = rgb.r;
    document.getElementById('greenSlider').value = rgb.g;
    document.getElementById('blueSlider').value = rgb.b;
    document.getElementById('redValue').textContent = rgb.r;
    document.getElementById('greenValue').textContent = rgb.g;
    document.getElementById('blueValue').textContent = rgb.b;
}

function updateColorFromSliders() {
    const red = parseInt(document.getElementById('redSlider').value);
    const green = parseInt(document.getElementById('greenSlider').value);
    const blue = parseInt(document.getElementById('blueSlider').value);
    
    document.getElementById('redValue').textContent = red;
    document.getElementById('greenValue').textContent = green;
    document.getElementById('blueValue').textContent = blue;
    
    const hex = rgbToHex(red, green, blue);
    updateColorDisplay(hex);
}

function initializeContrastCalculator() {
    const fgColor = document.getElementById('foregroundColor');
    const bgColor = document.getElementById('backgroundColor');
    
    [fgColor, bgColor].forEach(input => {
        input.addEventListener('input', calculateContrast);
    });
}

function calculateContrast() {
    const fgHex = document.getElementById('foregroundColor').value;
    const bgHex = document.getElementById('backgroundColor').value;
    
    const fgRgb = hexToRgb(fgHex);
    const bgRgb = hexToRgb(bgHex);
    
    const fgLuminance = calculateLuminance(fgRgb.r, fgRgb.g, fgRgb.b);
    const bgLuminance = calculateLuminance(bgRgb.r, bgRgb.g, bgRgb.b);
    
    const contrast = (Math.max(fgLuminance, bgLuminance) + 0.05) / (Math.min(fgLuminance, bgLuminance) + 0.05);
    
    const ratioElement = document.querySelector('.contrast-ratio');
    const accessibilityElement = document.querySelector('.accessibility');
    
    ratioElement.textContent = `Contrast Ratio: ${contrast.toFixed(2)}:1`;
    
    let accessibility = '';
    if (contrast >= 7) {
        accessibility = 'AAA (Excellent)';
    } else if (contrast >= 4.5) {
        accessibility = 'AA (Good)';
    } else if (contrast >= 3) {
        accessibility = 'AA (Large Text)';
    } else {
        accessibility = 'Insufficient Contrast';
    }
    
    accessibilityElement.textContent = `WCAG: ${accessibility}`;
}

function initializeGradientGenerator() {
    document.getElementById('generateGradient').addEventListener('click', generateGradient);
}

function generateGradient() {
    const color1 = document.getElementById('gradientColor1').value;
    const color2 = document.getElementById('gradientColor2').value;
    const direction = document.getElementById('gradientDirection').value;
    
    const gradientPreview = document.getElementById('gradientPreview');
    const gradientCode = document.getElementById('gradientCode');
    
    const gradient = `linear-gradient(${direction}, ${color1}, ${color2})`;
    
    gradientPreview.style.background = gradient;
    gradientCode.textContent = `background: ${gradient};`;
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        renderColorCategories(colorData);
        return;
    }
    
    const filteredCategories = colorData.map(category => {
        const filteredColors = category.colors.filter(color => 
            color.name.toLowerCase().includes(searchTerm) || 
            color.hex.toLowerCase().includes(searchTerm) ||
            color.rgb.toLowerCase().includes(searchTerm)
        );
        
        return {
            ...category,
            colors: filteredColors
        };
    }).filter(category => category.colors.length > 0);
    
    renderColorCategories(filteredCategories);
}

function renderColorPalettes() {
    const container = document.getElementById('paletteContainer');
    container.innerHTML = '';
    
    predefinedPalettes.forEach(palette => {
        const paletteElement = createPaletteElement(palette.name, palette.colors);
        container.appendChild(paletteElement);
    });
}

function createPaletteElement(name, colors) {
    const paletteElement = document.createElement('div');
    paletteElement.className = 'palette';
    
    let colorsHTML = '';
    let codesHTML = '';
    
    colors.forEach(color => {
        colorsHTML += `<div class="palette-color" style="background-color: ${color};" data-color="${color}"></div>`;
        codesHTML += `<span class="palette-code" data-code="${color}">${color}</span>`;
    });
    
    paletteElement.innerHTML = `
        <div class="palette-colors">
            ${colorsHTML}
        </div>
        <div class="palette-info">
            <div class="palette-name">${name}</div>
            <div class="palette-codes">
                ${codesHTML}
            </div>
        </div>
    `;
    
    return paletteElement;
}

function generateRandomPalette() {
    const paletteNames = ["Random Palette", "Creative Colors", "Harmony", "Spectrum"];
    const randomName = paletteNames[Math.floor(Math.random() * paletteNames.length)];
    
    const colors = [];
    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    
    const paletteElement = createPaletteElement(randomName, colors);
    const container = document.getElementById('paletteContainer');
    container.insertBefore(paletteElement, container.firstChild);
}

function renderColorCategories(categories) {
    const container = document.getElementById('colorCategories');
    container.innerHTML = '';
    
    categories.forEach(category => {
        const categoryElement = document.createElement('div');
        categoryElement.className = 'category';
        
        let colorsHTML = '';
        category.colors.forEach(color => {
            colorsHTML += `
                <div class="color-item">
                    <div class="color-preview" style="background-color: ${color.hex};"></div>
                    <div class="color-info">
                        <div class="color-name">${color.name}</div>
                        <div class="color-codes">
                            <div class="color-code" data-code="${color.hex}">${color.hex}</div>
                            <div class="color-code" data-code="${color.rgb}">${color.rgb}</div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        categoryElement.innerHTML = `
            <div class="category-header">${category.category}</div>
            <div class="color-list">${colorsHTML}</div>
        `;
        
        container.appendChild(categoryElement);
    });
    
    addCopyFunctionality();
}

function toggleTheme() {
    currentState.currentTheme = currentState.currentTheme === 'light' ? 'dark' : 'light';
    updateTheme();
}

function updateTheme() {
    document.body.setAttribute('data-theme', currentState.currentTheme);
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.textContent = currentState.currentTheme === 'light' ? 'Dark Mode' : 'Light Mode';
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
}

function calculateLuminance(r, g, b) {
    const [rs, gs, bs] = [r, g, b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function addCopyFunctionality() {
    document.querySelectorAll('.color-code, .palette-code').forEach(element => {
        element.addEventListener('click', function() {
            const code = this.getAttribute('data-code');
            copyToClipboard(code);
        });
    });
    
    document.querySelectorAll('.palette-color').forEach(element => {
        element.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            copyToClipboard(color);
        });
    });
    
    document.querySelectorAll('.copy-btn[data-target]').forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const text = document.getElementById(targetId).value || document.getElementById(targetId).textContent;
            copyToClipboard(text);
        });
    });
    
    document.querySelectorAll('.copy-btn[data-code]').forEach(btn => {
        btn.addEventListener('click', function() {
            const codeType = this.getAttribute('data-code');
            let codeToCopy = '';
            
            switch(codeType) {
                case 'hex': codeToCopy = document.getElementById('hexCode').textContent; break;
                case 'rgb': codeToCopy = document.getElementById('rgbCode').textContent; break;
                case 'hsl': codeToCopy = document.getElementById('hslCode').textContent; break;
            }
            
            copyToClipboard(codeToCopy);
        });
    });
}

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Copied: ' + text);
        });
    } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification('Copied: ' + text);
    }
}

function showNotification(message) {
    const notification = document.getElementById('copyNotification');
    notification.textContent = message;
    notification.style.opacity = '1';
    
    setTimeout(() => {
        notification.style.opacity = '0';
    }, 2000);
}

function setupEventListeners() {
    document.getElementById('searchButton').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keyup', function(event) {
        if (event.key === 'Enter') performSearch();
    });

    document.getElementById('generatePalette').addEventListener('click', generateRandomPalette);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    addCopyFunctionality();
}
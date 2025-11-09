// ============================================
// POSTCARD INTERACTIVE FUNCTIONALITY
// Villa's Coding Experience Project
// ============================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleccionar el elemento de la postcard
    const postcard = document.getElementById('postcard');
    
    // Variable para rastrear el estado de la postcard
    let isFlipped = false;
    
    // Función para voltear la postcard
    function flipPostcard() {
        isFlipped = !isFlipped;
        
        if (isFlipped) {
            postcard.classList.add('flipped');
            console.log('Postcard volteada - Mostrando reverso');
        } else {
            postcard.classList.remove('flipped');
            console.log('Postcard volteada - Mostrando frente');
        }
    }
    
    // Event listener para el click
    postcard.addEventListener('click', function(e) {
        e.stopPropagation();
        flipPostcard();
    });
    
    // Event listener para teclado (Espacio o Enter para voltear)
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault();
            flipPostcard();
        }
    });
    
    // Mensaje de bienvenida en consola
    console.log('🎨 Postcard interactiva cargada correctamente');
    console.log('💻 Proyecto: Mi Experiencia en Programación');
    console.log('👨‍💻 Desarrollado para: Villa - CodeLabG2');
    
});

// ============================================
// FUNCIONES ADICIONALES (Opcional)
// ============================================

// Función para resetear la postcard al frente
function resetPostcard() {
    const postcard = document.getElementById('postcard');
    postcard.classList.remove('flipped');
    isFlipped = false;
}

// Función para obtener el estado actual
function getPostcardState() {
    return isFlipped ? 'back' : 'front';
}

// Exportar funciones si es necesario (para uso futuro)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        resetPostcard,
        getPostcardState
    };
}
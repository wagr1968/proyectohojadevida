// ========================================
// SCRIPT PRINCIPAL - PORTFOLIO WILLIAM GUTIÉRREZ
// ========================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio de William Gutiérrez cargado correctamente');
    
    // Inicializar EmailJS
    initEmailJS();
    
    // Inicializar todas las funcionalidades
    initNavigation();
    initContactForm();
    initScrollEffects();
    initAnimations();
    initProgressBars();
});

// ========================================
// CONFIGURACIÓN DE EMAIL SIMPLE
// ========================================
function initEmailJS() {
    // No necesitamos inicializar nada para la solución simple
    console.log('Sistema de email simple inicializado');
}

// ========================================
// NAVEGACIÓN SUAVE
// ========================================
function initNavigation() {
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Agregar evento click a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenir comportamiento por defecto
            
            // Obtener el ID de la sección objetivo
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calcular posición considerando la altura de la navbar fija
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Scroll suave a la sección
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                console.log(`Navegando a la sección: ${targetId}`);
            }
        });
    });
    
    // Efecto de navbar al hacer scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            navbar.style.background = 'rgba(52, 46, 230, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(52, 46, 230, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================
function initContactForm() {
    const formulario = document.getElementById('formulario-contacto');
    
    if (formulario) {
        // Agregar evento de envío del formulario
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío por defecto
            
            // Obtener datos del formulario
            const formData = new FormData(formulario);
            const nombre = formData.get('nombre');
            const correo = formData.get('correo');
            const mensaje = formData.get('mensaje');
            
            // Validar campos
            if (validarFormulario(nombre, correo, mensaje)) {
                // Simular envío del formulario
                enviarFormulario(nombre, correo, mensaje);
            }
        });
        
        // Validación en tiempo real
        const inputs = formulario.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validarCampo(this);
            });
            
            input.addEventListener('input', function() {
                // Limpiar mensaje de error si existe
                limpiarError(this);
            });
        });
    }
}

// Función para validar el formulario completo
function validarFormulario(nombre, correo, mensaje) {
    let esValido = true;
    
    // Validar nombre
    if (!nombre || nombre.trim().length < 2) {
        mostrarError('nombre', 'El nombre debe tener al menos 2 caracteres');
        esValido = false;
    }
    
    // Validar correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo || !emailRegex.test(correo)) {
        mostrarError('correo', 'Por favor ingresa un correo electrónico válido');
        esValido = false;
    }
    
    // Validar mensaje
    if (!mensaje || mensaje.trim().length < 10) {
        mostrarError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
        esValido = false;
    }
    
    return esValido;
}

// Función para validar un campo individual
function validarCampo(campo) {
    const valor = campo.value.trim();
    const tipo = campo.type;
    const nombre = campo.name;
    
    switch (nombre) {
        case 'nombre':
            if (valor.length < 2) {
                mostrarError(nombre, 'El nombre debe tener al menos 2 caracteres');
                return false;
            }
            break;
            
        case 'correo':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(valor)) {
                mostrarError(nombre, 'Por favor ingresa un correo electrónico válido');
                return false;
            }
            break;
            
        case 'mensaje':
            if (valor.length < 10) {
                mostrarError(nombre, 'El mensaje debe tener al menos 10 caracteres');
                return false;
            }
            break;
    }
    
    limpiarError(campo);
    return true;
}

// Función para mostrar error en un campo
function mostrarError(nombreCampo, mensaje) {
    const campo = document.getElementById(nombreCampo);
    const formGroup = campo.closest('.form-group');
    
    // Limpiar error anterior si existe
    limpiarError(campo);
    
    // Crear elemento de error
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = mensaje;
    errorElement.style.color = '#f902E6';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.25rem';
    
    // Agregar error al form group
    formGroup.appendChild(errorElement);
    
    // Agregar clase de error al campo
    campo.style.borderColor = '#f902E6';
}

// Función para limpiar error de un campo
function limpiarError(campo) {
    const formGroup = campo.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    
    if (errorMessage) {
        errorMessage.remove();
    }
    
    campo.style.borderColor = 'rgba(255, 255, 255, 0.1)';
}

// Función para enviar el formulario
function enviarFormulario(nombre, correo, mensaje) {
    // Mostrar indicador de carga
    const botonEnviar = document.querySelector('.btn-enviar');
    const textoOriginal = botonEnviar.textContent;
    
    botonEnviar.textContent = 'Preparando...';
    botonEnviar.disabled = true;
    
    // Simular un pequeño delay para mejor UX
    setTimeout(() => {
        // Crear el contenido del email
        const asunto = `Mensaje desde portafolio web - ${nombre}`;
        const cuerpoEmail = `Hola William,

Te escribo desde tu portafolio web:

Nombre: ${nombre}
Email: ${correo}
Fecha: ${new Date().toLocaleString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}

Mensaje:
${mensaje}

---
Este mensaje fue enviado desde tu portafolio web.`;

        // Codificar el contenido para URL
        const asuntoCodificado = encodeURIComponent(asunto);
        const cuerpoCodificado = encodeURIComponent(cuerpoEmail);
        
        // Crear el enlace mailto
        const mailtoLink = `mailto:wagr1968@gmail.com?subject=${asuntoCodificado}&body=${cuerpoCodificado}`;
        
        // Abrir el cliente de email
        window.open(mailtoLink, '_blank');
        
        // Mensaje de éxito en consola
        console.log('Formulario enviado correctamente');
        console.log('Datos enviados:', {
            nombre: nombre,
            correo: correo,
            mensaje: mensaje,
            fecha: new Date().toISOString()
        });
        
        // Mostrar mensaje de éxito al usuario
        mostrarMensajeExito();
        
        // Limpiar formulario
        document.getElementById('formulario-contacto').reset();
        
        // Restaurar botón
        botonEnviar.textContent = textoOriginal;
        botonEnviar.disabled = false;
        
    }, 1000); // 1 segundo de delay para mejor UX
}

// Función para mostrar mensaje de éxito
function mostrarMensajeExito() {
    // Crear elemento de mensaje de éxito
    const mensajeExito = document.createElement('div');
    mensajeExito.className = 'mensaje-exito';
    mensajeExito.innerHTML = `
        <div style="
            background: linear-gradient(45deg, #2E84E6, #f902E6);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            text-align: center;
            margin: 1rem 0;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            animation: slideInDown 0.5s ease-out;
        ">
            <h4 style="margin: 0 0 0.5rem 0; font-family: 'Montserrat', sans-serif;">¡Mensaje Preparado!</h4>
            <p style="margin: 0; font-size: 0.9rem;">Se abrirá tu cliente de email con el mensaje listo para enviar a wagr1968@gmail.com</p>
        </div>
    `;
    
    // Insertar mensaje después del formulario
    const formulario = document.getElementById('formulario-contacto');
    formulario.parentNode.insertBefore(mensajeExito, formulario.nextSibling);
    
    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        mensajeExito.remove();
    }, 5000);
}

// Función para mostrar mensaje de error
function mostrarMensajeError() {
    // Crear elemento de mensaje de error
    const mensajeError = document.createElement('div');
    mensajeError.className = 'mensaje-error';
    mensajeError.innerHTML = `
        <div style="
            background: linear-gradient(45deg, #e74c3c, #c0392b);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            text-align: center;
            margin: 1rem 0;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            animation: slideInDown 0.5s ease-out;
        ">
            <h4 style="margin: 0 0 0.5rem 0; font-family: 'Montserrat', sans-serif;">¡Error al Enviar!</h4>
            <p style="margin: 0; font-size: 0.9rem;">Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo o contacta directamente a wagr1968@gmail.com</p>
        </div>
    `;
    
    // Insertar mensaje después del formulario
    const formulario = document.getElementById('formulario-contacto');
    formulario.parentNode.insertBefore(mensajeError, formulario.nextSibling);
    
    // Remover mensaje después de 7 segundos
    setTimeout(() => {
        mensajeError.remove();
    }, 7000);
}

// ========================================
// EFECTOS DE SCROLL
// ========================================
function initScrollEffects() {
    // Crear observer para animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animar barras de progreso cuando sean visibles
                if (entry.target.classList.contains('habilidades-grid')) {
                    animateProgressBars();
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos que deben animarse
    const elementsToAnimate = document.querySelectorAll('.experiencia-card, .educacion-card, .habilidades-grid');
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// ========================================
// ANIMACIONES ADICIONALES
// ========================================
function initAnimations() {
    // Efecto de hover en las tarjetas de educación
    const educacionCards = document.querySelectorAll('.educacion-card');
    
    educacionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de hover en las tarjetas de experiencia
    const experienciaCards = document.querySelectorAll('.experiencia-card');
    
    experienciaCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Efecto de typing en el nombre principal
    const nombrePrincipal = document.querySelector('.nombre-principal');
    if (nombrePrincipal) {
        const textoOriginal = nombrePrincipal.textContent;
        nombrePrincipal.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < textoOriginal.length) {
                nombrePrincipal.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Iniciar efecto de typing después de un pequeño delay
        setTimeout(typeWriter, 1000);
    }
}

// ========================================
// BARRAS DE PROGRESO
// ========================================
function initProgressBars() {
    // Las barras de progreso se animarán cuando sean visibles
    // Esta función se llama desde initScrollEffects
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progreso');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 200);
    });
}

// ========================================
// FUNCIONES UTILITARIAS
// ========================================

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje, tipo = 'info') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.textContent = mensaje;
    
    // Estilos de la notificación
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        max-width: 300px;
    `;
    
    // Colores según el tipo
    switch (tipo) {
        case 'success':
            notificacion.style.background = 'linear-gradient(45deg, #2E84E6, #f902E6)';
            break;
        case 'error':
            notificacion.style.background = '#f902E6';
            break;
        default:
            notificacion.style.background = '#2E84E6';
    }
    
    document.body.appendChild(notificacion);
    
    // Remover notificación después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            notificacion.remove();
        }, 500);
    }, 3000);
}

// Función para copiar información de contacto
function copiarContacto(tipo) {
    let texto = '';
    
    switch (tipo) {
        case 'email':
            texto = 'wagr1968@gmail.com';
            break;
        case 'telefono':
            texto = '+57 3153090482';
            break;
    }
    
    navigator.clipboard.writeText(texto).then(() => {
        mostrarNotificacion(`${tipo.charAt(0).toUpperCase() + tipo.slice(1)} copiado al portapapeles`, 'success');
    }).catch(() => {
        mostrarNotificacion('Error al copiar información', 'error');
    });
}

// ========================================
// EVENTOS GLOBALES
// ========================================

// Prevenir envío de formularios por defecto
document.addEventListener('submit', function(e) {
    if (e.target.id !== 'formulario-contacto') {
        e.preventDefault();
    }
});

// Efecto de partículas en el cursor (opcional)
document.addEventListener('mousemove', function(e) {
    // Crear efecto de partículas siguiendo el cursor
    if (Math.random() > 0.95) { // Solo ocasionalmente
        crearParticula(e.clientX, e.clientY);
    }
});

function crearParticula(x, y) {
    const particula = document.createElement('div');
    particula.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: #f902E6;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: particulaFloat 1s ease-out forwards;
    `;
    
    document.body.appendChild(particula);
    
    setTimeout(() => {
        particula.remove();
    }, 1000);
}

// ========================================
// ANIMACIONES CSS ADICIONALES (inyectadas via JS)
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(30px);
        }
    }
    
    @keyframes particulaFloat {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// ========================================
// FUNCIÓN PARA MOSTRAR TODOS LOS ESTUDIOS
// ========================================
function mostrarTodosLosEstudios() {
    const estudiosAdicionales = document.getElementById('estudios-adicionales');
    const botonVerMas = document.querySelector('.btn-ver-mas');
    
    if (estudiosAdicionales.style.display === 'none' || estudiosAdicionales.style.display === '') {
        // Mostrar estudios adicionales
        estudiosAdicionales.style.display = 'block';
        botonVerMas.textContent = 'Ocultar Estudios';
        
        // Scroll suave hacia la sección
        estudiosAdicionales.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Animar la aparición
        estudiosAdicionales.style.opacity = '0';
        estudiosAdicionales.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            estudiosAdicionales.style.transition = 'all 0.6s ease-out';
            estudiosAdicionales.style.opacity = '1';
            estudiosAdicionales.style.transform = 'translateY(0)';
        }, 100);
        
        console.log('Mostrando todos los estudios adicionales');
    } else {
        // Ocultar estudios adicionales
        estudiosAdicionales.style.transition = 'all 0.6s ease-out';
        estudiosAdicionales.style.opacity = '0';
        estudiosAdicionales.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            estudiosAdicionales.style.display = 'none';
            botonVerMas.textContent = 'Ver Todos los Estudios';
        }, 600);
        
        console.log('Ocultando estudios adicionales');
    }
}

// ========================================
// INICIALIZACIÓN FINAL
// ========================================
console.log('🎉 Portfolio de William Gutiérrez inicializado correctamente');
console.log('📧 Formulario de contacto configurado');
console.log('🎨 Efectos visuales activados');
console.log('📱 Diseño responsive habilitado');
console.log('📚 Sección de educación con todos los estudios configurada');

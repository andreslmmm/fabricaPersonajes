from flask import Flask, render_template, request, jsonify
import os
import glob
from Elfos import FabricarElfos
from Enanos import FabricarEnanos
from Humanos import FabricarHumanos
from Orcos import FabricarOrcos
from interfaces import FactoryAbstract

app = Flask(__name__)

# Diccionario de fábricas disponibles
FABRICAS = {
    'elfos': FabricarElfos(),
    'enanos': FabricarEnanos(),
    'humanos': FabricarHumanos(),
    'orcos': FabricarOrcos()
}

class ClienteWeb:
    def __init__(self, fabrica: FactoryAbstract):
        self.fabrica = fabrica
        self.componentes = {}

    def crear_personaje(self):
        """Crea todos los componentes del personaje"""
        self.componentes['cuerpo'] = self.fabrica.crear_cuerpo()
        self.componentes['montura'] = self.fabrica.crear_montura()
        self.componentes['armadura'] = self.fabrica.crear_armadura()
        self.componentes['arma'] = self.fabrica.crear_arma()
        return self.componentes

    def obtener_acciones(self, componentes_seleccionados):
        """Ejecuta las acciones solo para los componentes seleccionados"""
        acciones = []
        if 'cuerpo' in componentes_seleccionados:
            acciones.append("Analizando cuerpo...")
        if 'montura' in componentes_seleccionados:
            acciones.append("Montando...")
        if 'armadura' in componentes_seleccionados:
            acciones.append("Equipando armadura...")
        if 'arma' in componentes_seleccionados:
            acciones.append("Preparando arma...")
        return acciones

def get_image_for_component(tipo_personaje, componente):
    """Busca la primera imagen disponible para un componente específico"""
    carpeta_componente = f"static/img/{tipo_personaje}/{componente}"
    
    if not os.path.exists(carpeta_componente):
        print(f"[DEBUG] Carpeta no existe: {carpeta_componente}")
        return None
    
    # Buscar archivos de imagen comunes
    extensiones = ['*.png', '*.jpg', '*.jpeg', '*.gif', '*.webp']
    
    for extension in extensiones:
        archivos = glob.glob(os.path.join(carpeta_componente, extension))
        if archivos:
            imagen_path = archivos[0].replace('static/', '/static/').replace('\\', '/')
            print(f"[DEBUG] Imagen encontrada: {imagen_path}")
            return imagen_path
    
    print(f"[DEBUG] No se encontraron imágenes en: {carpeta_componente}")
    return None

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/crear_personaje', methods=['POST'])
def crear_personaje():
    try:
        data = request.get_json()
        tipo_personaje = data.get('tipo', '').lower()
        componentes_seleccionados = data.get('componentes', [])
        
        print(f"[DEBUG] Recibido: tipo={tipo_personaje}, componentes={componentes_seleccionados}")
        
        if tipo_personaje not in FABRICAS:
            return jsonify({'error': 'Tipo de personaje no válido'}), 400
        
        # Crear cliente con la fábrica correspondiente
        cliente = ClienteWeb(FABRICAS[tipo_personaje])
        componentes = cliente.crear_personaje()
        
        # Filtrar solo los componentes seleccionados
        resultado = {
            'tipo': tipo_personaje,
            'componentes': {},
            'imagenes': {},
            'acciones': []
        }
        
        for componente in componentes_seleccionados:
            if componente in componentes:
                resultado['componentes'][componente] = str(componentes[componente].__class__.__name__)
                imagen_path = get_image_for_component(tipo_personaje, componente)
                resultado['imagenes'][componente] = imagen_path
        
        resultado['acciones'] = cliente.obtener_acciones(componentes_seleccionados)
        
        print(f"[DEBUG] Resultado: {resultado}")
        return jsonify(resultado)
        
    except Exception as e:
        print(f"[ERROR] {str(e)}")
        return jsonify({'error': f'Error interno del servidor: {str(e)}'}), 500

@app.route('/tipos_personajes')
def tipos_personajes():
    return jsonify({
        'tipos': list(FABRICAS.keys()),
        'componentes': ['cuerpo', 'montura', 'armadura', 'arma']
    })

if __name__ == '__main__':
    # Crear carpeta de imágenes si no existe
    if not os.path.exists('static/img'):
        os.makedirs('static/img')
    
    app.run(debug=True)

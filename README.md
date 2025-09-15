# Fábrica de Personajes - Frontend Flask

Una aplicación web Flask que implementa el patrón Abstract Factory para crear personajes de fantasía con diferentes componentes.

## Características

- **Interfaz web intuitiva** con Bootstrap 5
- **Selección de tipos de personaje**: Elfos, Enanos, Humanos, Orcos
- **Componentes personalizables**: Cuerpo, Montura, Armadura, Arma
- **Diseño responsivo** y animaciones suaves
- **API REST** para la creación de personajes

## Instalación

1. Instala las dependencias:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Crea la carpeta de imágenes:
\`\`\`bash
mkdir -p static/img
\`\`\`

3. Ejecuta la aplicación:
\`\`\`bash
python app.py
\`\`\`

4. Abre tu navegador en `http://localhost:5000`

## Estructura de Imágenes

Las imágenes deben colocarse en `static/img/` con los siguientes nombres:

### Elfos
- `elfo_cuerpo.png`
- `elfo_caballo.png`
- `elfo_armadura.png`
- `elfo_arco.png`

### Enanos
- `enano_cuerpo.png`
- `enano_pony.png`
- `enano_armadura.png`
- `enano_hacha.png`

### Humanos
- `humano_cuerpo.png`
- `humano_caballo.png`
- `humano_armadura.png`
- `humana_espada.png`

### Orcos
- `orco_cuerpo.png`
- `orco_lobo.png`
- `orco_armadura.png`
- `orco_maza.png`

## Uso

1. Selecciona el tipo de personaje del menú desplegable
2. Marca los componentes que deseas incluir
3. Haz clic en "Crear Personaje"
4. Ve el resultado con las imágenes y acciones del personaje

## API Endpoints

- `GET /` - Página principal
- `POST /crear_personaje` - Crea un personaje personalizado
- `GET /tipos_personajes` - Lista tipos y componentes disponibles

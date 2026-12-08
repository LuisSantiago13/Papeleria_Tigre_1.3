# TIGRE PRINT

Aplicación de escritorio desarrollada en Python con PySide6 para cargar imágenes y documentos, visualizar páginas, distribuir impresiones y calcular cotizaciones según cobertura de tinta, tamaño de papel y costos configurables.

## Funciones principales

- Cargar varias imágenes desde archivos locales.
- Mostrar miniaturas y una vista previa de las imágenes.
- Cargar documentos PDF y Office.
- Convertir Word, Excel y PowerPoint a PDF.
- Navegar por las páginas de documentos cargados.
- Analizar la cobertura de cian, magenta, amarillo y negro.
- Detectar automáticamente si una página es a color o en blanco y negro.
- Calcular costos de producción y precios de venta.
- Configurar la cantidad de copias y el modo de impresión.
- Distribuir documentos e imágenes para impresión.
- Arrastrar y soltar archivos directamente en la aplicación.

## Diagrama de flujo

```mermaid
flowchart TD
    A([Abrir TIGRE PRINT]) --> B[Cargar ventana principal]

    B --> C{¿Qué desea procesar?}

    C -- Imágenes --> D[Abrir y seleccionar archivos de imagen]
    D --> E[Crear miniaturas y cargar vista previa]
    E --> F[Editar, eliminar o distribuir imágenes]
    F --> G[Enviar a ventana de distribución]

    C -- Documentos --> H[Abrir ventana de documentos]
    H --> I[Seleccionar PDF, Word, Excel o PowerPoint]
    I --> J[Convertir formatos Office a PDF]
    J --> K[Agregar documentos al gestor]
    K --> L[Mostrar miniatura y navegación de páginas]

    L --> M[Elegir modo de impresión]
    M --> N[Elegir cantidad de copias]
    N --> O[Analizar páginas]

    O --> P[Calcular cobertura CMYK]
    P --> Q{¿Es página a color o B/N?}

    Q -- Blanco y negro --> R[Aplicar tarifa según cantidad]
    Q -- Color --> S[Calcular precio por cobertura y costo]

    R --> T[Calcular costo de papel y tinta]
    S --> T
    T --> U[Aplicar margen y redondeo]
    U --> V[Mostrar total, costo y ganancia]
    V --> W[Mostrar detalle por página]

    G --> X([Completar distribución])
    W --> Y([Finalizar cotización])
```

## Tecnologías

- Python
- PySide6 / Qt
- PyMuPDF (`fitz`) para PDF
- Pillow para procesamiento de imágenes
- LibreOffice o soporte Office para conversiones
- Archivos JSON para configuración de costos

## Requisitos

Instala Python 3 y las bibliotecas necesarias:

```bash
python -m pip install PySide6 Pillow pymupdf
```

Según los formatos Office utilizados, puede ser necesario tener LibreOffice instalado y disponible en el sistema para convertir archivos Word, Excel y PowerPoint a PDF.

El proyecto está preparado principalmente para Windows, pero también puede ejecutarse en otros sistemas si cuentan con las dependencias necesarias.

## Ejecutar el programa

Desde la carpeta raíz del proyecto:

```bash
python manin.py
```

Si estás en Windows y deseas comprobar la conversión de documentos:

```powershell
python prueba_documentos.py
```

## Formatos compatibles

### Imágenes

- JPEG / JPG
- PNG
- BMP
- WebP
- TIFF / TIF

### Documentos

- PDF
- Word: DOC, DOCX, DOCM, RTF
- Excel: XLS, XLSB, XLSM, XLSX
- PowerPoint: PPT, PPTM, PPTX

## Flujo de uso

### 1. Cargar imágenes

Desde la ventana principal puedes:

- Usar **Cargar imágenes**.
- Seleccionar varias imágenes.
- Arrastrar archivos a la ventana.
- Ver miniaturas y la vista previa.
- Eliminar una o varias imágenes.
- Limpiar toda la lista.

### 2. Cargar documentos

Usa **Cargar documentos** para abrir la ventana de cotización documental.

La aplicación permite:

- Cargar varios archivos compatibles.
- Convertir documentos Office a PDF.
- Ver una vista previa de cada página.
- Navegar con **Anterior** y **Siguiente**.
- Cambiar el modo de impresión.
- Configurar la cantidad de copias.

### 3. Calcular una cotización

Al elegir **Analizar y calcular precio**, el programa:

- Analiza cada página.
- Calcula el tamaño del papel.
- Determina cobertura CMYK.
- Calcula consumo de tinta y costo de papel.
- Obtiene el precio según el tipo de impresión.
- Suma el total de todas las copias.
- Muestra costo estimado y ganancia.

También puedes consultar el **detalle por página**, donde se muestra:

- Documento.
- Página.
- Tipo de impresión.
- Cobertura Cian.
- Cobertura Magenta.
- Cobertura Amarillo.
- Cobertura Negro.
- Costo de producción.
- Precio de venta.

## Configuración de costos

La configuración principal se encuentra en:

```text
configuracion/costos_impresion.json
```

Este archivo puede contener parámetros como:

- DPI de análisis.
- Costos de papel.
- Costos de tinta.
- Costo operativo.
- Margen de ganancia.
- Precio mínimo de impresión.
- Precio de referencia.
- Cobertura de referencia.
- Redondeo de precios.

Antes de modificar el archivo, crea una copia de seguridad y conserva su formato JSON válido.

## Estructura del proyecto

```text
Papeleria_Tigre_1.3/
├── manin.py                         # Punto de entrada
├── prueba_documentos.py             # Pruebas de procesamiento documental
├── configuracion/
│   └── costos_impresion.json        # Costos y parámetros comerciales
├── cotizacion/
│   ├── calculadora_precios.py
│   ├── cotizador_documentos.py
│   ├── descuentos.py
│   └── gestor_costos.py
├── impresion/
│   ├── __init__.py
│   └── gestor_impresoras.py
├── interfaz/
│   ├── editor_imagen.py
│   ├── ventana_principal.py
│   ├── ventana_documentos.py
│   ├── ventana_distribucion.py
│   ├── ventana_cotizacion.py
│   └── ventana_impresion.py
├── procesamiento/
│   ├── analizador_cobertura.py
│   ├── analizador_pdf.py
│   ├── conversor_office.py
│   ├── distribucion.py
│   ├── generador_pdf.py
│   ├── gestor_documentos.py
│   └── imagenes.py
├── recursos/                        # Recursos gráficos o archivos adicionales
└── temporales/                      # Archivos temporales de procesamiento
```

## Módulos principales

- `manin.py`: inicia la aplicación Qt.
- `ventana_principal.py`: administra imágenes cargadas y abre las demás ventanas.
- `ventana_documentos.py`: carga documentos, muestra vistas previas y calcula cotizaciones.
- `gestor_documentos.py`: administra archivos PDF convertidos y temporales.
- `analizador_pdf.py`: analiza páginas, tamaños y cobertura CMYK.
- `cotizador_documentos.py`: calcula costos, precios, ganancias y totales.
- `gestor_costos.py`: carga la configuración económica desde JSON.
- `descuentos.py`: determina precios por cantidad en blanco y negro.
- `conversor_office.py`: convierte documentos Office a PDF.
- `ventana_distribucion.py`: permite organizar o distribuir documentos e imágenes.

## Convenciones internas

Los nombres de carpetas y módulos mezclan mayúsculas y minúsculas en algunos archivos. Al ejecutar el programa desde Windows, normalmente coinciden con el sistema de archivos. Para Linux o macOS, se recomienda revisar las importaciones y confirmar que las rutas de carpetas coincidan exactamente.

Ejemplos:

```python
from Procesamiento.gestor_documentos import GestorDocumentos
from Cotizacion.cotizador_documentos import CotizadorDocumentos
```

## Solución de problemas

### No abre la aplicación

Comprueba que PySide6 esté instalado:

```bash
python -m pip install PySide6
```

Luego ejecuta desde la raíz:

```bash
python manin.py
```

### No se puede cargar un PDF

Instala PyMuPDF:

```bash
python -m pip install pymupdf
```

### No se abre una imagen

Instala o actualiza Pillow:

```bash
python -m pip install --upgrade Pillow
```

### Los documentos Word, Excel o PowerPoint no se convierten

- Verifica que LibreOffice esté instalado.
- Comprueba que la ruta del ejecutable esté disponible.
- Asegúrate de tener permisos para crear archivos temporales.
- Prueba primero con `prueba_documentos.py`.

### La cotización muestra valores incorrectos

Revisa:

- `configuracion/costos_impresion.json`.
- El número de copias.
- El modo seleccionado.
- El tamaño real de cada página.
- La cobertura de tinta calculada.

## Contribuciones

Las mejoras pueden incluir:

- Gestión persistente de pedidos.
- Exportación de cotizaciones.
- Conexión directa con impresoras.
- Historial de clientes y documentos.
- Configuración visual de costos.
- Empaquetado como ejecutable para Windows.
- Pruebas automatizadas de conversión y cotización.

/* =========================================
   ALBA FASHION - PRODUCTOS
========================================= */

const productos = [
    {
        nombre: "Bomber de paño",
        categoria: "PAÑOS",
        precioUnidad: 220,
        precioMayor: 165,
        tallas: ["S", "M", "L"],
        descripcion: "Material paño con forro por dentro, estilo oversize.",
        imagen: "imagenes/paños/bombers/cadete-paño-part1.jpeg",
        imagenesColores: [
            "imagenes/paños/bombers/cadete-paño-part2.jpeg",
            "imagenes/paños/bombers/bomber-paño.jpeg",
            "imagenes/paños/bombers/bom-paño-col1.jpeg",
            "imagenes/paños/bombers/bom-paño-col2.jpeg"
        ]
    },

    {
        nombre: "Chanel de paño",
        categoria: "PAÑOS",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["S", "M", "L"],
        descripcion: "Material paño peinado con forro por dentro, horma normal.",
        imagen: "imagenes/paños/chanel/chanelpaño.jpeg",
        imagenesColores: [
            "imagenes/paños/chanel/chanelpaño.jpeg",
            "imagenes/paños/chanel/chanel-paño.jpeg",
            "imagenes/paños/chanel/chan-paño-col1.jpeg",
            "imagenes/paños/chanel/chan-paño-col2.jpeg"
        ]
    },

    {
        nombre: "Napoleon Paño",
        categoria: "PAÑOS",
        precioUnidad: 200,
        precioMayor: 160,
        tallas: ["S", "M", "L"],
        descripcion: "Material paño con forro por dentro, COLORES SEGUN TEMPORADA.",
        imagen: "imagenes/paños/napoleon/napoleon-col2.jpeg",
        imagenesColores: [
            "imagenes/paños/napoleon/napoleon.jpeg",
            "imagenes/paños/napoleon/napoleon-col1.jpeg",
            "imagenes/paños/napoleon/napoleon-col2.jpeg"
        ]
    },

    {
        nombre: "Camisaco Jean",
        categoria: "JEANS",
        precioUnidad: 180,
        precioMayor: 140,
        tallas: ["S", "M", "L"],
        descripcion: "Jean pre lavado 100% algodon,corte oversize.",
        imagen: "imagenes/jeans/camisacos/camisaco-jean.jpeg",
        imagenesColores: [
            "imagenes/jeans/camisacos/camisaco-jean1.jpeg",
            "imagenes/jeans/camisacos/camisaco-jean2.jpeg",
            "imagenes/jeans/camisacos/camisaco-jean3.jpeg"
        ]
    },

    {
        nombre: "Blazer Clásico NUEVO",
        categoria: "BLAZER",
        precioUnidad: 180,
        precioMayor: 125,
        tallas: ["S", "M", "L","XL"],
        descripcion: "Material catania, colores segun temporada.",
        imagen: "imagenes/catania/blazer-clasico/blazer-clasico.jpeg",
        imagenesColores: [
            "imagenes/catania/blazer-clasico/blazer-clasico1.jpeg",
            "imagenes/catania/blazer-clasico/blazer-clasico2.jpeg",
            "imagenes/catania/blazer-clasico/blazer-clasico3.jpeg",
            "imagenes/catania/blazer-clasico/blazer-clasico4.jpeg"
        ]
    },

    {
        nombre: "Crop Cuello Cadete",
        categoria: "GAMUZADOS",
        precioUnidad: 150,
        precioMayor: 110,
        tallas: ["S", "M", "L"],
        descripcion: "Suede gamuza licrado (colores segun temporada).",
        imagen: "imagenes/gamuzados/crop/crop-gamuza.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/crop/crop-gamuza1.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza2.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza3.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza4.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza5.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza6.jpeg",
            "imagenes/gamuzados/crop/crop-gamuza7.jpeg"
        ]
    },

    {
        nombre: "Chalecos Jean",
        categoria: "JEANS",
        precioUnidad: 140,
        precioMayor: 105,
        tallas: ["S", "M", "L"],
        descripcion: "Material jeans (tonos azules), Drill (colores), 100% aldogón.",
        imagen: "imagenes/jeans/chaleco/chaleco.jpeg",
        imagenesColores: [
            "imagenes/jeans/chaleco/chaleco.jpeg",
            "imagenes/jeans/chaleco/chaleco1.jpeg",
            "imagenes/jeans/chaleco/chaleco2.jpeg",
            "imagenes/jeans/chaleco/chaleco3.jpeg",
            "imagenes/jeans/chaleco/chaleco4.jpeg",
            "imagenes/jeans/chaleco/chaleco5.jpeg",
            "imagenes/jeans/chaleco/chaleco6.jpeg",
            "imagenes/jeans/chaleco/chaleco7.jpeg",
        ]
    },

    {
        nombre: "Sacos Paño",
        categoria: "PAÑOS",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["S", "M", "L"],
        descripcion: "Sacos en Paño semi oversize, colores segun temporada.",
        imagen: "imagenes/paños/saco/saco.jpeg",
        imagenesColores: [
            "imagenes/paños/saco/saco1.jpeg",
            "imagenes/paños/saco/saco2.jpeg",
            "imagenes/paños/saco/saco3.jpeg",
            "imagenes/paños/saco/saco4.jpeg",
            "imagenes/paños/saco/saco5.jpeg"
        ]
    },

    {
        nombre: "Bomber Gamuza",
        categoria: "GAMUZADOS",
        precioUnidad: 220,
        precioMayor: 165,
        tallas: ["S", "M", "L"],
        descripcion: "Material suede gamuza, casaca oversize con forro, colores segun temporada.",
        imagen: "imagenes/gamuzados/bomber/bombergamuza.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/bomber/bomber-suede1.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede2.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede3.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede4.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede5.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede6.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede7.jpeg",
            "imagenes/gamuzados/bomber/bomber-suede8.jpeg"
        ]
    },

    {
        nombre: "Casaca Cuello Cadete",
        categoria: "GAMUZADOS",
        precioUnidad: 190,
        precioMayor: 145,
        tallas: ["S", "M", "L"],
        descripcion: "Material suede gamuza con forro interno, colores segun temporada.",
        imagen: "imagenes/gamuzados/casaca-cadete/cadetesuede.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/casaca-cadete/cadetesuede.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete1.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete2.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete3.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete4.jpeg",
            "imagenes/gamuzados/casaca-cadete/casaca-cadete5.jpeg"
        ]
    },

    {
        nombre: "Casacas Paño",
        categoria: "PAÑOS",
        precioUnidad: 195,
        precioMayor: 150,
        tallas: ["S", "M", "L"],
        descripcion: "Modelo clasico de paño licrado, disponible en 10 tonos (según la temporada).",
        imagen: "imagenes/paños/casacas/casaca-paño.jpeg",
        imagenesColores: [
            "imagenes/paños/casacas/casaca-paño1.jpeg",
            "imagenes/paños/casacas/casaca-paño2.jpeg",
            "imagenes/paños/casacas/casaca-paño3.jpeg",
            "imagenes/paños/casacas/casaca-paño4.jpeg",
            "imagenes/paños/casacas/casaca-paño5.jpeg"
        ]
    },

    {
        nombre: "Clasico Jean",
        categoria: "JEANS",
        precioUnidad: 170,
        precioMayor: 130,
        tallas: ["S", "M", "L","G","XL","XXL"],
        descripcion: "Largo hasta la cadera (con bolsillos internos y externos).",
        imagen: "imagenes/jeans/clasico/clasico-jean.jpeg",
        imagenesColores: [
            "imagenes/jeans/clasico/clasico-jean1.jpeg",
            "imagenes/jeans/clasico/clasico-jean2.jpeg",
            "imagenes/jeans/clasico/clasico-jean3.jpeg"
        ]
    },

    {
        nombre: "Camisaco Paño",
        categoria: "PAÑOS",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["S", "M", "L"],
        descripcion: "Camisaco Oversize en paño.",
        imagen: "imagenes/paños/camisaco/camisaco.jpeg",
        imagenesColores: [
            "imagenes/paños/camisaco/camisaco.jpeg",
            "imagenes/paños/camisaco/camisaco1.jpeg",
            "imagenes/paños/camisaco/camisaco2.jpeg",
            "imagenes/paños/camisaco/camisaco3.jpeg"
        ]
    },

    {
        nombre: "Napoleon Suede",
        categoria: "GAMUZADOS",
        precioUnidad: 210,
        precioMayor: 155,
        tallas: ["S", "M", "L"],
        descripcion: "Material gamuzado con forro interno.",
        imagen: "imagenes/gamuzados/napoleon/napoleon-suede.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/napoleon/napoleon-suede1.jpeg",
            "imagenes/gamuzados/napoleon/napoleon-suede2.jpeg",
            "imagenes/gamuzados/napoleon/napoleon-suede3.jpeg",
            "imagenes/gamuzados/napoleon/napoleon-suede4.jpeg"
        ]
    },

    {
        nombre: "Biker Suede Gamuza (NUEVO)",
        categoria: "GAMUZADOS",
        precioUnidad: 190,
        precioMayor: 145,
        tallas: ["S", "M", "L"],
        descripcion: "Material gamuzado con forro interno, colores segun temporada.",
        imagen: "imagenes/gamuzados/biker/biker-gamuza2.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/biker/biker-gamuza1.jpeg",
            "imagenes/gamuzados/biker/biker-gamuza.jpeg",
            "imagenes/gamuzados/biker/biker-gamuza3.jpeg",
            "imagenes/gamuzados/biker/biker-gamuza4.jpeg",
            "imagenes/gamuzados/biker/biker-gamuza5.jpeg",
            "imagenes/gamuzados/biker/biker-gamuza6.jpeg"
        ]
    },

    {
        nombre: "Blazer Crop Catania",
        categoria: "BLAZER",
        precioUnidad: 150,
        precioMayor: 110,
        tallas: ["S", "M", "L"],
        descripcion: "Material catania, colores segun temporada.",
        imagen: "imagenes/catania/blazer-crop/blazer-crop.jpeg",
        imagenesColores: [
            "imagenes/catania/blazer-crop/blazer-crop1.jpeg",
            "imagenes/catania/blazer-crop/blazer-crop2.jpeg",
            "imagenes/catania/blazer-crop/blazer-crop3.jpeg",
            "imagenes/catania/blazer-crop/blazer-crop4.jpeg",
            "imagenes/catania/blazer-crop/blazer-crop5.jpeg"
        ]
    },

    {
        nombre: "Oversize Jean",
        categoria: "JEANS",
        precioUnidad: 180,
        precioMayor: 140,
        tallas: ["S", "M", "L"],
        descripcion: "Corte oversize.",
        imagen: "imagenes/jeans/casaca/casaca-jean.jpeg",
        imagenesColores: [
            "imagenes/jeans/casaca/casaca-jean1.jpeg",
            "imagenes/jeans/casaca/casaca-jean2.jpeg",
            "imagenes/jeans/casaca/casaca-jean3.jpeg"
        ]
    },

    {
        nombre: "Cargo Crop Jean ",
        categoria: "JEANS",
        precioUnidad: 170,
        precioMayor: 130,
        tallas: ["S", "M", "L"],
        descripcion: "Material 100% algodon, CUELLO CLASICO.",
        imagen: "imagenes/jeans/crop/crop-jean.jpeg",
        imagenesColores: [
            "imagenes/jeans/crop/crop-jean.jpeg",
            "imagenes/jeans/crop/crop-jean1.jpeg",
            "imagenes/jeans/crop/crop-jean2.jpeg"
        ]
    },

    {
        nombre: "Aviador Frisado",
        categoria: "FRISADOS",
        precioUnidad: 220,
        precioMayor: 140,
        tallas: ["S", "M", "L","XL"],
        descripcion: "Material cuero volcado con pelo oso, colores segun temporada.",
        imagen: "imagenes/frisados/aviador/aviador.jpeg",
        imagenesColores: [
            "imagenes/frisados/aviador/aviador1.jpeg",
            "imagenes/frisados/aviador/aviador2.jpeg",
            "imagenes/frisados/aviador/aviador3.jpeg",
            "imagenes/frisados/aviador/aviador4.jpeg",
            "imagenes/frisados/aviador/aviador5.jpeg",
            "imagenes/frisados/aviador/aviador6.jpeg"
        ]
    },

    {
        nombre: "Cargo Crop Jean Cadete",
        categoria: "JEANS",
        precioUnidad: 170,
        precioMayor: 130,
        tallas: ["S", "M", "L"],
        descripcion: "Material 100% algodon, CUELLO CADETE.",
        imagen: "imagenes/jeans/crop-cadete/crop-cadete.jpeg",
        imagenesColores: [
            "imagenes/jeans/crop-cadete/crop-cadete1.jpeg",
            "imagenes/jeans/crop-cadete/crop-cadete2.jpeg",
            "imagenes/jeans/crop-cadete/crop-cadete3.jpeg",
            "imagenes/jeans/crop-cadete/crop-cadete4.jpeg"
        ]
    },

    {
        nombre: "Casaca Cuello Clásico",
        categoria: "GAMUZADOS",
        precioUnidad: 180,
        precioMayor: 140,
        tallas: ["S", "M", "L"],
        descripcion: "Material suede gamuza con forro interno, colores segun temporada.",
        imagen: "imagenes/gamuzados/casaca-clasica/casaca-clasica.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/casaca-clasica/casaca-clasica1.jpeg",
            "imagenes/gamuzados/casaca-clasica/casaca-clasica2.jpeg",
            "imagenes/gamuzados/casaca-clasica/casaca-clasica3.jpeg",
            "imagenes/gamuzados/casaca-clasica/casaca-clasica4.jpeg",
            "imagenes/gamuzados/casaca-clasica/casaca-clasica5.jpeg"
        ]
    },

    {
        nombre: "Blazer manga 3/4",
        categoria: "BLAZER",
        precioUnidad: 160,
        precioMayor: 115,
        tallas: ["S", "M", "L", "XL"],
        descripcion: "Material catania, colores segun temporada.",
        imagen: "imagenes/catania/blazer34/blazer-34.jpeg",
        imagenesColores: [
            "imagenes/catania/blazer34/blazer-34-part1.jpeg",
            "imagenes/catania/blazer34/blazer-34-part2.jpeg",
            "imagenes/catania/blazer34/blazer-34-part3.jpeg",
            "imagenes/catania/blazer34/blazer-34-part4.jpeg"
        ]
    },

    {
        nombre: "Gabardina Suede",
        categoria: "GAMUZADOS",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["S", "M", "L"],
        descripcion: "Material suede gamuza con forro interno, colores segun temporada.",
        imagen: "imagenes/gamuzados/gabardina/gabardinasuede.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/gabardina/gabardinasuede.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop6.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop7.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop1.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop2.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop3.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop4.jpeg",
            "imagenes/gamuzados/gabardina/gabardina-crop5.jpeg"
        ]
    },

    {
        nombre: "Napoleón Jean",
        categoria: "JEANS",
        precioUnidad: 195,
        precioMayor: 150,
        tallas: ["S", "M", "L"],
        descripcion: "Jean pre lavado 100% algodón, colores según temporada.",
        imagen: "imagenes/jeans/napoleon/napoleonjean1.jpeg",
        imagenesColores: [
            "imagenes/jeans/napoleon/napoleonjean1.jpeg",
            "imagenes/jeans/napoleon/napoleon-jean.jpeg",
            "imagenes/jeans/napoleon/napoleon-jean1.jpeg",
            "imagenes/jeans/napoleon/napoleon-jean2.jpeg"
        ]
    },

    {
        nombre: "Aviador Gamulan",
        categoria: "FRISADOS",
        precioUnidad: 270,
        precioMayor: 200,
        tallas: ["S", "M", "L","XL"],
        descripcion: "Colores segun temporada.",
        imagen: "imagenes/frisados/gamulan/aviadorgamulan22.jpeg",
        imagenesColores: [
            "imagenes/frisados/gamulan/aviadorgamulan22.jpeg",
            "imagenes/frisados/gamulan/gamulan.jpeg",
            "imagenes/frisados/gamulan/gamulan1.jpeg",
            "imagenes/frisados/gamulan/gamulan2.jpeg",
            "imagenes/frisados/gamulan/gamulan3.jpeg",
            "imagenes/frisados/gamulan/gamulan4.jpeg",
            "imagenes/frisados/gamulan/gamulan5.jpeg",
            "imagenes/frisados/gamulan/gamulan6.jpeg"
        ]
    },

    {
        nombre: "Clasico Cuero",
        categoria: "CUEROS",
        precioUnidad: 170,
        precioMayor: 130,
        tallas: ["S", "M", "L"],
        descripcion: "Material eco cuero.",
        imagen: "imagenes/cueros/clasicos/clasico-cuero.jpeg",
        imagenesColores: [
            "imagenes/cueros/clasicos/clasico-cuero1.jpeg",
            "imagenes/cueros/clasicos/clasico-cuero2.jpeg",
            "imagenes/cueros/clasicos/clasico-cuero3.jpeg",
            "imagenes/cueros/clasicos/clasico-cuero4.jpeg"
        ]
    },

    {
        nombre: "Biker Jean",
        categoria: "JEANS",
        precioUnidad: 160,
        precioMayor: 135,
        tallas: ["P", "S", "M", "L"],
        descripcion: "Horma semi oversize.",
        imagen: "imagenes/jeans/biker/biker-jean.jpeg",
        imagenesColores: [
            "imagenes/jeans/biker/biker-jean4.jpeg",
            "imagenes/jeans/biker/biker-jean1.jpeg",
            "imagenes/jeans/biker/biker-jean2.jpeg",
            "imagenes/jeans/biker/biker-jean3.jpeg"
        ]
    },

    {
        nombre: "Bomber Cuero",
        categoria: "CUEROS",
        precioUnidad: 220,
        precioMayor: 165,
        tallas: ["S", "M", "L"],
        descripcion: "ECO Cuero con forro por dentro, estilo oversize.",
        imagen: "imagenes/cueros/bombers/bombercuero22.jpeg",
        imagenesColores: [
            "imagenes/cueros/bombers/bombercuero22.jpeg",
            "imagenes/cueros/bombers/bombercuero.jpeg",
            "imagenes/cueros/bombers/bomber-cuero2.jpeg",
            "imagenes/cueros/bombers/bomber-cuero3.jpeg",
            "imagenes/cueros/bombers/bomber-cuero.jpeg",
            "imagenes/cueros/bombers/bom-cueros-part1.jpeg",
            "imagenes/cueros/bombers/bom-cueros-part2.jpeg",
            "imagenes/cueros/bombers/bom-cueros-part3.jpeg"
        ]
    },

     {
        nombre: "Casaca Animal Print con Cierre",
        categoria: "GAMUZADOS",
        precioUnidad: 180,
        precioMayor: 120,
        tallas: ["S", "M", "L"],
        descripcion: "Chaqueta suede gamuza con forro interno, disponible en 4 colores.",
        imagen: "imagenes/gamuzados/animal-print-cierre/animalprintcierre.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/animal-print-cierre/animalprintcierre.jpeg",
            "imagenes/gamuzados/animal-print-cierre/animal-print-cierre.jpeg",
            "imagenes/gamuzados/animal-print-cierre/animal-print-cierre1.jpeg",
            "imagenes/gamuzados/animal-print-cierre/animal-print-cierre2.jpeg",
            "imagenes/gamuzados/animal-print-cierre/animal-print-cierre3.jpeg",
            "imagenes/gamuzados/animal-print-cierre/animal-print-cierre4.jpeg"
        ]
    },

     {
        nombre: "Casaca Animal Print",
        categoria: "GAMUZADOS",
        precioUnidad: 170,
        precioMayor: 110,
        tallas: ["S", "M", "L"],
        descripcion: "Chaqueta suede gamuza, disponible en 4 colores.",
        imagen: "imagenes/gamuzados/animal-print/suedeanimalprint.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/animal-print/suedeanimalprint.jpeg",
            "imagenes/gamuzados/animal-print/animal-print.jpeg"
        ]
    },

    {
        nombre: "Camisaco Cuero",
        categoria: "CUEROS",
        precioUnidad: 180,
        precioMayor: 135,
        tallas: ["S", "M", "L", "G"],
        descripcion: "Material eco cuero.",
        imagen: "imagenes/cueros/camisacos/camisaco-cuero.jpeg",
        imagenesColores: [
            "imagenes/cueros/camisacos/camisaco-cuero1.jpeg",
            "imagenes/cueros/camisacos/camisaco-cuero2.jpeg",
            "imagenes/cueros/camisacos/camisaco-cuero3.jpeg",
            "imagenes/cueros/camisacos/camisaco-cuero4.jpeg"
        ]
    },

    {
        nombre: "Casaca Carnero",
        categoria: "PAÑOS",
        precioUnidad: 210,
        precioMayor: 158,
        tallas: ["S", "M", "L"],
        descripcion: "Casaca con forro, material carnero, semi oversize.",
        imagen: "imagenes/paños/carnero/carnero-part1.jpeg",
        imagenesColores: [
            "imagenes/paños/carnero/carnero-part2.jpeg",
            "imagenes/paños/carnero/carnero-col1.jpeg",
            "imagenes/paños/carnero/carnero-col2.jpeg",
            "imagenes/paños/carnero/carnero-col3.jpeg",
            "imagenes/paños/carnero/carnero-col4.jpeg",
            "imagenes/paños/carnero/carnero-col5.jpeg",
            "imagenes/paños/carnero/carnero-col6.jpeg"
        ]
    },

    {
        nombre: "Biker Combinado",
        categoria: "CUEROS",
        precioUnidad: 220,
        precioMayor: 170,
        tallas: ["S", "M", "L"],
        descripcion: "Material eco cuero combinado con gamuza.",
        imagen: "imagenes/cueros/combinado/cuero-combinado.jpeg",
        imagenesColores: [
            "imagenes/cueros/combinado/cuero-combinado-col1.jpeg",
            "imagenes/cueros/combinado/cuero-combinado-col2.jpeg",
            "imagenes/cueros/combinado/cuero-combinado-col3.jpeg"
        ]
    },

    {
        nombre: "Bomber Corderoy",
        categoria: "TODOS",
        precioUnidad: 180,
        precioMayor: 130,
        tallas: ["S", "M", "L"],
        descripcion: "Material corderoy.",
        imagen: "imagenes/corderoy/bomber-corderoy.jpeg",
        imagenesColores: [
            "imagenes/corderoy/bomber-corderoy1.jpeg",
            "imagenes/corderoy/bomber-corderoy2.jpeg",
            "imagenes/corderoy/bomber-corderoy3.jpeg",
            "imagenes/corderoy/bomber-corderoy4.jpeg",
            "imagenes/corderoy/bomber-corderoy5.jpeg"
        ]
    },

    {
        nombre: "Casaca suede",
        categoria: "GAMUZADOS",
        precioUnidad: 170,
        precioMayor: 115,
        tallas: ["S", "M", "L"],
        descripcion: "Material gamuzado (suede), horma normal.",
        imagen: "imagenes/gamuzados/casacas/casacasuede.jpeg",
        imagenesColores: [
            "imagenes/gamuzados/casacas/casacasuede.jpeg",
            "imagenes/gamuzados/casacas/casaca-suede.jpeg",
            "imagenes/gamuzados/casacas/cas-suede-col1.jpeg",
            "imagenes/gamuzados/casacas/cas-suede-col2.jpeg",
            "imagenes/gamuzados/casacas/cas-suede-col3.jpeg"
        ]
    },

    {
        nombre: "Bomber Cuero Cadete",
        categoria: "CUEROS",
        precioUnidad: 220,
        precioMayor: 170,
        tallas: ["S", "M", "L"],
        descripcion: "Material eco cuero con forro, estilo oversize.",
        imagen: "imagenes/cueros/bombers/bomber-cadete.jpeg",
        imagenesColores: [
            "imagenes/cueros/bombers/bomber-cadete-col1.jpeg",
            "imagenes/cueros/bombers/bomber-cadete-col2.jpeg",
            "imagenes/cueros/bombers/bomber-cadete-col3.jpeg"
        ]
    },

    {
        nombre: "Biker Cuero",
        categoria: "CUEROS",
        precioUnidad: 190,
        precioMayor: 145,
        tallas: ["S", "M", "L"],
        descripcion: "Material eco cuero, con forro por dentro.",
        imagen: "imagenes/cueros/bikers/BIKERCUERO22.jpeg",
        imagenesColores: [
            "imagenes/cueros/bikers/bikercuero.jpeg",
            "imagenes/cueros/bikers/biker-cuero-col1.jpeg",
            "imagenes/cueros/bikers/biker-cuero-col2.jpeg",
            "imagenes/cueros/bikers/biker-cuero-col3.jpeg",
            "imagenes/cueros/bikers/biker-cuero-col4.jpeg"
        ]
    },

    {
        nombre: "Chanel Con Estampado",
        categoria: "PAÑOS",
        precioUnidad: 195,
        precioMayor: 150,
        tallas: ["S", "M", "L"],
        descripcion: "Material paño con forro por dentro.",
        imagen: "imagenes/paños/chanel/chanel-estampado.jpeg",
        imagenesColores: [
            "imagenes/paños/chanel/chanel-estampado.jpeg",
            "imagenes/paños/chanel/chanel-estampado-col1.jpeg",
            "imagenes/paños/chanel/chanel-estampado-col2.jpeg",
            "imagenes/paños/chanel/chanel-estampado-col3.jpeg",
            "imagenes/paños/chanel/chanel-estampado-col4.jpeg",
            "imagenes/paños/chanel/chanel-estampado-col5.jpeg"
        ]
    },

    {
        nombre: "Jacket cadete",
        categoria: "CUEROS",
        precioUnidad: 190,
        precioMayor: 140,
        tallas: ["S", "M", "L"],
        descripcion: "Material eco cuero efecto mate (lavado).",
        imagen: "imagenes/cueros/cuero-mate/cuero-mate-col3.jpeg",
        imagenesColores: [
            "imagenes/cueros/cuero-mate/cuero-mate-col1.jpeg",
            "imagenes/cueros/cuero-mate/cuero-mate-col2.jpeg",
            "imagenes/cueros/cuero-mate/cuero-mate.jpeg",
            "imagenes/cueros/cuero-mate/cuero-mate-col4.jpeg",
            "imagenes/cueros/cuero-mate/cuero-mate-col5.jpeg"
        ]
    },

    {
        nombre: "Gabardina de paño",
        categoria: "PAÑOS",
        precioUnidad: 210,
        precioMayor: 155,
        tallas: ["S", "M", "L"],
        descripcion: "Material paño, clasico horma normal.",
        imagen: "imagenes/paños/gabardinas/gabardina-paño.jpeg",
        imagenesColores: [
            "imagenes/paños/gabardinas/gab-paño-col.jpeg"
        ]
    }
];


/* =========================================
   ELEMENTOS DEL HTML
========================================= */

const lista = document.getElementById("lista-productos");
const buscador = document.getElementById("buscar");
const limpiarBusqueda = document.getElementById("limpiar-busqueda");
const botones = document.querySelectorAll(".categoria");

const modal = document.getElementById("modal-producto");
const cerrarModal = document.getElementById("cerrar-modal");
const tituloModal = document.getElementById("titulo-modal");
const galeria = document.getElementById("galeria-colores");
const precioModal = document.getElementById("precio-modal");
const tallasModal = document.getElementById("tallas-modal");

const listaPopulares = document.getElementById("lista-populares");
const anteriorPopular = document.getElementById("anterior-popular");
const siguientePopular = document.getElementById("siguiente-popular");
const seccionPopulares = document.querySelector(".modelos-populares");

// Controla el modal y el boton Atrás del celular
let modalAbiertoEnHistorial = false;


/* =========================================
   MODELOS POPULARES
========================================= */

const nombresPopulares = [
    "Bomber Gamuza",
    "Camisaco Jean",
    "Chanel de paño",
    "Bomber Cuero",
    "Napoleon Paño",
    "Sacos Paño",
    "Blazer manga 3/4",
    "Napoleon Suede",
    "Casaca Cuello Cadete",
    "Aviador Frisado",
    "Bomber Cuero Cadete",
    "Casaca suede",
    "Gabardina Suede",
    "Casaca Carnero",
    "Bomber Corderoy",
    "Biker Cuero"
];

let categoriaActual = "Todas";


/* =========================================
   MOSTRAR U OCULTAR POPULARES
========================================= */

function actualizarPopulares() {
    if (!seccionPopulares || !buscador) return;

    const mostrar =
        categoriaActual.toLowerCase() === "todas" &&
        buscador.value.trim() === "";

    seccionPopulares.style.display = mostrar ? "block" : "none";
}

function actualizarPremium() {
    const seccionPremium = document.querySelector(".seccion-premium");
    const buscador = document.getElementById("buscador");

    if (!seccionPremium) return;

    const categoriaTodas =
        categoriaActual.toLowerCase() === "todas" ||
        categoriaActual.toLowerCase() === "todos";

    const busquedaVacia = !buscador || buscador.value.trim() === "";

    seccionPremium.style.display =
        categoriaTodas && busquedaVacia ? "block" : "none";
}

/* =========================================
   MOSTRAR PRODUCTOS
========================================= */

function mostrarProductos() {
    if (!lista || !buscador) return;

    lista.innerHTML = "";

    const texto = buscador.value.toLowerCase().trim();

    actualizarPopulares();
    actualizarPremium();

    const filtrados = productos.filter(producto => {
        const coincideNombre =
            producto.nombre.toLowerCase().includes(texto);

        const categoria = categoriaActual.toLowerCase();

        const coincideCategoria =
            categoria === "todas" ||
            categoria === "todos" ||
            producto.categoria.toLowerCase() === categoria;

        return coincideNombre && coincideCategoria;
    });

    if (filtrados.length === 0) {
        lista.innerHTML = `
            <div class="sin-productos">
                <h3>Próximamente ♡</h3>
                <p>Estamos preparando nuestra colección.</p>
            </div>
        `;
        return;
    }

    filtrados.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 class="foto-producto">

            <div class="info-producto">
                <h3 class="nombre-producto">${producto.nombre}</h3>

                <div class="precios-producto">
                    <p class="precio-unidad">
                        Unidad: Bs. ${producto.precioUnidad}
                    </p>
                    <p class="precio-mayor">
                        Por mayor: Bs. ${producto.precioMayor}
                    </p>
                </div>

                <p class="texto-tallas">Tallas disponibles</p>

                <div class="tallas">
                    ${producto.tallas.map(talla =>
                        `<span>${talla}</span>`
                    ).join("")}
                </div>

                <p class="descripcion-producto">
                    ${producto.descripcion || ""}
                </p>
            </div>
        `;

        tarjeta.querySelector(".foto-producto")
            .addEventListener("click", () => abrirModal(producto));

        lista.appendChild(tarjeta);
    });
}


/* =========================================
   MOSTRAR MODELOS POPULARES
========================================= */

function mostrarPopulares() {
    if (!listaPopulares) {
        console.error("No se encontró lista-populares en el HTML.");
        return;
    }

    listaPopulares.innerHTML = "";

    nombresPopulares.forEach(nombre => {
        const producto = productos.find(p => p.nombre === nombre);

        if (!producto) {
            console.warn("No se encontró el modelo popular:", nombre);
            return;
        }

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-popular";

        tarjeta.innerHTML = `
            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 class="foto-popular">

            <div class="info-popular">
                <h3>${producto.nombre}</h3>
                <p>Por mayor: Bs. ${producto.precioMayor}</p>
            </div>
        `;

        tarjeta.querySelector(".foto-popular")
            .addEventListener("click", () => abrirModal(producto));

        listaPopulares.appendChild(tarjeta);
    });
}


/* =========================================
   FLECHAS DEL CARRUSEL
========================================= */

if (siguientePopular && listaPopulares) {
    siguientePopular.addEventListener("click", () => {
        const carrusel = listaPopulares.parentElement;

        carrusel.scrollBy({
            left: carrusel.clientWidth * 0.85,
            behavior: "smooth"
        });
    });
}

if (anteriorPopular && listaPopulares) {
    anteriorPopular.addEventListener("click", () => {
        const carrusel = listaPopulares.parentElement;

        carrusel.scrollBy({
            left: -carrusel.clientWidth * 0.85,
            behavior: "smooth"
        });
    });
}


/* =========================================
   ABRIR MODAL
========================================= */

function abrirModal(producto) {
    if (!modal || !tituloModal || !galeria ||
        !precioModal || !tallasModal) return;

    modal.style.display = "flex";

    // Añade una entrada al historial para que Atrás cierre el modal
    if (!modalAbiertoEnHistorial) {
        history.pushState({ modalProducto: true }, "");
        modalAbiertoEnHistorial = true;
    }

    tituloModal.textContent = producto.nombre;
    galeria.innerHTML = "";

    producto.imagenesColores.forEach(foto => {
        const imagen = document.createElement("img");

        imagen.src = foto;
        imagen.alt = "Colores disponibles de " + producto.nombre;
        imagen.className = "foto-color";

        galeria.appendChild(imagen);
    });

    precioModal.innerHTML = `
        <p class="precio-unidad">
            Precio por unidad: Bs. ${producto.precioUnidad}
        </p>
        <p class="precio-mayor">
            Precio por mayor: Bs. ${producto.precioMayor}
        </p>
    `;

    tallasModal.textContent =
        "Tallas disponibles: " + producto.tallas.join(" · ");
}


/* =========================================
   CERRAR MODAL
========================================= */

function cerrarVentanaProducto() {
    if (!modal) return;

    modal.style.display = "none";
    modalAbiertoEnHistorial = false;
}

// La X, el fondo y Escape vuelven una entrada del historial,
// lo que activa popstate y cierra solamente el modal.
if (cerrarModal && modal) {
    cerrarModal.addEventListener("click", () => {
        if (modalAbiertoEnHistorial) {
            history.back();
        } else {
            cerrarVentanaProducto();
        }
    });

    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            if (modalAbiertoEnHistorial) {
                history.back();
            } else {
                cerrarVentanaProducto();
            }
        }
    });
}

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && modal && modal.style.display === "flex") {
        if (modalAbiertoEnHistorial) {
            history.back();
        } else {
            cerrarVentanaProducto();
        }
    }
});

// Botón Atrás del teléfono/navegador: cierra el modal si está abierto
window.addEventListener("popstate", () => {
    if (modal && modal.style.display === "flex") {
        cerrarVentanaProducto();
    }
});


/* =========================================
   BUSCADOR
========================================= */

if (buscador) {
    buscador.addEventListener("input", mostrarProductos);
}


/* =========================================
   LIMPIAR BÚSQUEDA
========================================= */

if (limpiarBusqueda && buscador) {
    limpiarBusqueda.addEventListener("click", () => {
        buscador.value = "";
        mostrarProductos();
    });
}


/* =========================================
   FILTRAR CATEGORÍAS
========================================= */

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        botones.forEach(b => b.classList.remove("activa"));

        boton.classList.add("activa");
        categoriaActual = boton.dataset.categoria || "Todas";

        mostrarProductos();
    });
});


/* =========================================
   INICIAR CATÁLOGO
========================================= */

botones.forEach(boton => {
    const categoria = (boton.dataset.categoria || "").toLowerCase();

    boton.classList.toggle(
        "activa",
        categoria === "todas" || categoria === "todos"
    );
});

mostrarPopulares();
mostrarProductos();

/* ==========================================
   ALBA FASHION - MODELOS PREMIUM
   SECCION ADICIONAL, NO MODIFICA LO ANTERIOR
========================================== */

// DATOS DE LOS MODELOS PREMIUM
const modelosPremium = [
    {
        nombre: "HOMBROS DESCUBIERTOS",
        precioUnidad: 160,
        precioMayor: 110,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma oversize.",
        imagen: "imagenes/tejidos/tejido2.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido2.jpeg",
            "imagenes/tejidos/tejido22.jpeg"
        ]
    },

    {
        nombre: "CAMISA BÁSICA",
        precioUnidad: 180,
        precioMayor: 148,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma oversize.",
        imagen: "imagenes/tejidos/tejido3.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido3.jpeg",
            "imagenes/tejidos/tejido33.jpeg"
        ]
    },

    {
        nombre: "TAPADO CROP",
        precioUnidad: 140,
        precioMayor: 105,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma normal.",
        imagen: "imagenes/tejidos/tejido4.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido4.jpeg",
            "imagenes/tejidos/tejido44.jpeg"
        ]
    },

    {
        nombre: "TAPADO MANGA CORTA",
        precioUnidad: 160,
        precioMayor: 125,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma normal.",
        imagen: "imagenes/tejidos/tejido5.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido5.jpeg",
            "imagenes/tejidos/tejido55.jpeg"
        ]
    },

    {
        nombre: "CUELLO REDONDO HILO DELGADO",
        precioUnidad: 165,
        precioMayor: 125,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma normal.",
        imagen: "imagenes/tejidos/tejido12.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido12.jpeg",
            "imagenes/tejidos/tejido1212.jpeg"
        ]
    },

    {
        nombre: "CLASICA, CUELLO ALTO",
        precioUnidad: 210,
        precioMayor: 165,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma Oversize.",
        imagen: "imagenes/tejidos/tejido6.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido6.jpeg",
            "imagenes/tejidos/tejido66.jpeg"
        ]
    },

    {
        nombre: "CARDIGAN OVERSIZE",
        precioUnidad: 220,
        precioMayor: 170,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma oversize.",
        imagen: "imagenes/tejidos/tejido1.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido1.jpeg",
            "imagenes/tejidos/tejido11.jpeg"
        ]
    },

    {
        nombre: "BÁSICO CUELLO V",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma oversize.",
        imagen: "imagenes/tejidos/tejido7.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido7.jpeg",
            "imagenes/tejidos/tejido77.jpeg"
        ]
    },

    {
        nombre: "BÁSICO MANGA LARGA",
        precioUnidad: 180,
        precioMayor: 145,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma oversize.",
        imagen: "imagenes/tejidos/tejido8.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido8.jpeg",
            "imagenes/tejidos/tejido88.jpeg"
        ]
    },

    {
        nombre: "PONCHO MANGA LARGA",
        precioUnidad: 160,
        precioMayor: 115,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma normal.",
        imagen: "imagenes/tejidos/tejido10.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido10.jpeg",
            "imagenes/tejidos/tejido1010.jpeg"
        ]
    },

    {
        nombre: "CARDIGANS CUELLO REDONDO",
        precioUnidad: 195,
        precioMayor: 150,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma OVERSIZE.",
        imagen: "imagenes/tejidos/tejido11-11.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido11-11.jpeg",
            "imagenes/tejidos/tejido11-111.jpeg"
        ]
    },

    {
        nombre: "CUELLO TORTUGA",
        precioUnidad: 210,
        precioMayor: 160,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma OVERSIZE.",
        imagen: "imagenes/tejidos/tejido13.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido13.jpeg",
            "imagenes/tejidos/tejido1313.jpeg"
        ]
    },

    {
        nombre: "BÁSICO HILO GRUESO",
        precioUnidad: 210,
        precioMayor: 165,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma OVERSIZE.",
        imagen: "imagenes/tejidos/tejido14.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido14.jpeg",
            "imagenes/tejidos/tejido1414.jpeg"
        ]
    },

    {
        nombre: "CANGURO",
        precioUnidad: 185,
        precioMayor: 150,
        tallas: ["TALLA ÚNICA"],
        descripcion: "Horma normal.",
        imagen: "imagenes/tejidos/tejido9.jpeg",
        imagenesColores: [
            "imagenes/tejidos/tejido9.jpeg",
            "imagenes/tejidos/tejido99.jpeg",
            "imagenes/tejidos/tejido999.jpeg"
        ]
    }

];


/* ==========================================
   ESTILOS DE MODELOS PREMIUM
========================================== */

const estilosPremium = document.createElement("style");

estilosPremium.textContent = `
.seccion-premium {
    width: 100%;
    max-width: 1500px;
    margin: 10px auto 35px;
    padding: 20px 65px;
}

.titulo-premium {
    margin-bottom: 22px;
}

.titulo-premium h2 {
    color: var(--texto);
    font-size: 27px;
    font-weight: 700;
    margin-bottom: 7px;
}

.titulo-premium p {
    color: var(--texto-suave);
    font-size: 14px;
}

.contenedor-premium {
    position: relative;
    width: 100%;
}

.carrusel-premium {
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}

.carrusel-premium::-webkit-scrollbar {
    display: none;
}

.lista-premium {
    display: flex;
    gap: 22px;
    width: max-content;
    padding: 5px 2px 15px;
}

.tarjeta-premium {
    flex: 0 0 220px;
    overflow: hidden;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(146, 91, 123, 0.09);
    scroll-snap-align: start;
    transition: transform .3s ease;
}

.tarjeta-premium:hover {
    transform: translateY(-5px);
}

.foto-premium {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    background: var(--rosa-claro);
    cursor: pointer;
}

.info-premium {
    padding: 15px 13px 17px;
}

.info-premium h3 {
    color: var(--texto);
    font-size: 17px;
    margin-bottom: 9px;
}

.info-premium p {
    font-size: 14px;
    margin-bottom: 5px;
}

.info-premium .unidad-premium {
    color: var(--rosa-malva);
    font-weight: 700;
}

.info-premium .mayor-premium {
    color: var(--texto-suave);
    font-weight: 600;
}

.flecha-premium {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    width: 55px;
    height: 85px;
    border: none;
    background: transparent;
    color: var(--rosa-malva);
    font-size: 65px;
    cursor: pointer;
}

.flecha-premium:hover {
    color: var(--malva-oscuro);
}

.flecha-premium.izquierda {
    left: -55px;
}

.flecha-premium.derecha {
    right: -55px;
}

@media (max-width: 800px) {
    .seccion-premium {
        padding: 18px 45px;
    }

    .tarjeta-premium {
        flex-basis: 195px;
    }
}

@media (max-width: 550px) {
    .seccion-premium {
        padding: 15px 35px;
        margin-bottom: 25px;
    }

    .titulo-premium h2 {
        font-size: 20px;
    }

    .titulo-premium p {
        font-size: 11px;
    }

    .tarjeta-premium {
        flex-basis: 155px;
        border-radius: 12px;
    }

    .info-premium {
        padding: 11px 9px 13px;
    }

    .info-premium h3 {
        font-size: 14px;
    }

    .info-premium p {
        font-size: 11px;
    }

    .flecha-premium {
        width: 35px;
        font-size: 48px;
    }

    .flecha-premium.izquierda {
        left: -32px;
    }

    .flecha-premium.derecha {
        right: -32px;
    }
}
`;

document.head.appendChild(estilosPremium);


/* ==========================================
   CREAR SECCION PREMIUM
========================================== */

function mostrarModelosPremium() {

    const populares = document.querySelector(".modelos-populares");

    if (!populares) return;

    const seccion = document.createElement("section");
    seccion.className = "seccion-premium";

    seccion.innerHTML = `
        <div class="titulo-premium">
            <h2>TEJIDOS PREMIUM (EDICIÓN LIMITADA)</h2>
            <p>Descubre nuestras prendas especiales, colección exclusiva ♡</p>
        </div>

        <div class="contenedor-premium">

            <button class="flecha-premium izquierda"
                    id="anterior-premium">
                ‹
            </button>

            <div class="carrusel-premium"
                 id="carrusel-premium">

                <div class="lista-premium"
                     id="lista-premium">
                </div>

            </div>

            <button class="flecha-premium derecha"
                    id="siguiente-premium">
                ›
            </button>

        </div>
    `;

    populares.parentNode.insertBefore(seccion, populares);

    const listaPremium = document.getElementById("lista-premium");

    modelosPremium.forEach(producto => {

        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-premium";

        tarjeta.innerHTML = `
            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 class="foto-premium">

            <div class="info-premium">

                <h3>${producto.nombre}</h3>

                <p class="unidad-premium">
                    Unidad: Bs. ${producto.precioUnidad}
                </p>

                <p class="mayor-premium">
                    Por mayor: Bs. ${producto.precioMayor}
                </p>

            </div>
        `;

        tarjeta.querySelector(".foto-premium")
            .addEventListener("click", () => {
                abrirModal(producto);
            });

        listaPremium.appendChild(tarjeta);
    });


    // FLECHAS DEL CARRUSEL

    document.getElementById("siguiente-premium")
        .addEventListener("click", () => {

            document.getElementById("carrusel-premium")
                .scrollBy({
                    left: 300,
                    behavior: "smooth"
                });
        });

    document.getElementById("anterior-premium")
        .addEventListener("click", () => {

            document.getElementById("carrusel-premium")
                .scrollBy({
                    left: -300,
                    behavior: "smooth"
                });
        });
}

// INICIAR MODELOS PREMIUM
mostrarModelosPremium();
actualizarPremium();
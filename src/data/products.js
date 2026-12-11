import biotin from "../assets/imgs/hims.png"
import sleep from "../assets/imgs/heers.png"
import collagen from "../assets/imgs/collagen.png"

const products = [
    {
        id: 1,
        name: "Biotin Gummy Vitamins",
        image: biotin,
        rating: 5,
        reviews: 53,
        description: "Biotin gummies for thicker hair, stronger nails, better skin, plus other key nutrients.",
        tags: ["Wild cherry flavor", "Gluten free"],
        servingSize: "1 gummy",
        totalServings: 30,
        affordability: 1,
        price: 16
    },
    {
        id: 2,
        name: "Sleep Gummy Vitamins",
        image: sleep,
        rating: 5,
        reviews: 58,
        description: "Melatonin gummies to help with restless nights so you can get to sleep and wake up feeling refreshed.",
        tags: ["Moonlit pomegranate flavor", "Gluten free"],
        servingSize: "2 gummies",
        totalServings: 30,
        affordability: 1,
        price: 19
    },
    {
        id: 3,
        name: "Collagen Protein Powder",
        image: collagen,
        rating: 4,
        reviews: 47,
        description: "Complete collagen support for your skin, hair, nails, bones, and joints.",
        tags: ["100% grass fed", "Gluten free"],
        servingSize: "1 scoop",
        totalServings: 30,
        affordability: 1,
        price: 27
    }
]

export default products
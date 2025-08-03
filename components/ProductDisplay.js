app.component('product-details', {
  props: {
    details: {
      type: Array,
      required: true
    }
  },
  template: 
   `<ul>
      <li v-for="(detail, index) in details" :key="index">{{ detail }}</li>
    </ul>`
})

app.component('product-display',{
    props:{
        premium:{
            type: Boolean,
            required: true,
        }
    },

    template:
    /*html*/
    `<div class="product-display">
            <div class="product-container">
                <div class="product-image">
                    <img :src="image" alt="product-image" :class="{ 'out-of-stock-img': !inStock }">
                </div>
                <div class="product-info">
                    <h1>{{ title }}</h1>
                    <p>{{ description }}</p>
                    <a :href="url">LOCATION</a>
                    <p v-if="inStock">In Stock</p>
                    <p v-else>Out Of Stock</p>
                    <p> {{ saleMessage }}</p>
                    <p>Shipping: {{ shipping }}</p>
                    <product-details :details="details"></product-details>
        
                    <div v-for="(variant, index) in variants" :key="variant.id" @mouseover="updateVariant(index)" 
                        class="color-circle" :style="{ backgroundColor: variant.color }">
                    </div>

                    <div v-for="size in sizes">{{ size }}</div>
                    <button class="button" :class="{ disabledButton: !inStock }" :disabled="!inStock"  @click="addToCart">Add to Cart</button>
                    <button class="button" @click="removeCart">Remove</button>
                </div>
            </div>
        </div>`,

        data() {
        return{
            product:'Socks',
            brand:'Trinh`',
            description:'Socks made of soft fabric',
            selectedVariant: 0,
            url: 'https://www.walmart.com/c/kp/captain-america-socks',
            details: ['50% cotton', '30% wool', '20% polyester'],
            onSale: true,
            variants: [
                {id: 2234, color: 'green', image:'./assets/images/socks_green.jpg', quantity: 50},
                {id: 2235, color: 'blue', image:'./assets/images/socks_blue.jpg', quantity: 0},
            ],
            sizes: ['XS', 'S', 'M', 'L', 'XL'],
        }
    },

    methods:{
        addToCart (){
            this.$emit('add-to-cart', this.variants[this.selectedVariant].id)
        },

        removeCart() {
            this.$emit('remove-from-cart', this.variants[this.selectedVariant].id)
        },

        updateVariant(index) {
            this.selectedVariant = index
        },

        updateImage(variantImage){
            this.image = variantImage
        },
    },

    computed: {
        title() {
            return this.brand + ' ' + this.product
        },

        image() {
            return this.variants[this.selectedVariant].image
            },
        inStock() {
            return this.variants[this.selectedVariant].quantity
        },

        saleMessage() {
            if (this.onSale) {
                return this.brand + ' ' + this.product + ' is on sale';
            }
            return '';
        },

        shipping(){
            if(this.premium){
                return 'Free'
            }
            return '2.99';
        }
    },
})
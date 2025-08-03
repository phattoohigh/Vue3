const app = Vue.createApp({
    data() {
        return{
            cart: [],
            premium: true,
            extraDetails: ['Special Edition', 'Made in Italy'],
        }
    },

    methods:{
      updateCart(id) {
      this.cart.push(id)
    },
      removefromCart(id){
        const index = this.cart.lastIndexOf(id);
      if (index !== -1) {
        this.cart.splice(index, 1);
      }
    },
    }
})
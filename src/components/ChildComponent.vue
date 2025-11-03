<template>
    <h1>Tôi là component con</h1>
    <h3>Dữ liệu nhận được từ component cha: {{ dataSet }}</h3>
    <input type="text" v-model="dataChange">
    <button v-on:click="sendDatatoParent()">Click tôi để gửi dữ liệu lên component cha</button>
</template>


<script>
    // import Vue from 'vue'
    import axios from 'axios'
    // import component1 from 'component1'
    // import component2 from 'component2'

    export default {
    /***********************************************************************************************************
     ******************************* Pass data to child component **********************************************
        **********************************************************************************************************/
    // prop: [variable1, variable2],
    // components: {component1, component2},
        data() {
            /***********************************************************************************************************
             ******************************* Initialize global variables ***********************************************
                **********************************************************************************************************/
            return {
                dataChange: ""
            }
        },
        created() {
            /***********************************************************************************************************
             *********************** Initialize data when this component is used. **************************************
                **********************************************************************************************************/
            
        },
        mounted() {
            /***********************************************************************************************************
             ******************** Once created, the interface is displayed and calls mounted. **************************
                **********************************************************************************************************/
            // Code JS chay o trong nay hoac dung cac thu vien khac nhu jQuery o day
            // jQuery code
            
        },
        watch: {
            /***********************************************************************************************************
             ********************************* Methods change value for a variable *************************************
                **********************************************************************************************************/
            
            // Khi 1 bien co su thay doi thi ham o day se thuc thi.
            // Ten ham se trung voi ten cua bien vua thay doi.
            
        },
        computed: {
            
        },
        methods: {
            /***********************************************************************************************************
             ******************************* Default functions that handle local data **********************************
            **********************************************************************************************************/
            /**
             * Example default function not using param
             */
            defaultFunction() {
                this.msg = "Replace message here!";
            },

            sendDatatoParent() {
                //send data to parent
                //$emit('tenbien gửi lên', 'dữ liệu gửi lên');
                this.$emit('dataChange', this.dataChange);
            },
          
            
            /***********************************************************************************************************
             ******* Async and await functions for manipulating server-side data through internal API protocols ********
            **********************************************************************************************************/
            /**
             * Call API sample
             */
            async callAPI() {
                try {
                    const callAPI = await axios.get('/apiendpoint', {
                        /************ Attach param for request here ***************/
                    }).then(function (response) {
                        console.log(response);
                    }).catch(function (errors) {
                        console.log(errors);
                    });
                    console.log(callAPI.data);
                } catch (err) {
                    console.log(err);
                }
            },
        },
    }
</script>

<style>
</style>
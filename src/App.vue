<script setup>

</script>

<template>
    <LoginComponent />
  

  <nav>
    <!-- <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink> -->
  </nav>
  <RouterView />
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
    props: ["dataSet"],
    // components: {component1, component2},
    data() {
        /***********************************************************************************************************
         ******************************* Initialize global variables ***********************************************
            **********************************************************************************************************/
        return {
            employeeNumberCurrent: null
        }
    },
    created() {
        /***********************************************************************************************************
         *********************** Initialize data when this component is used. **************************************
            **********************************************************************************************************/
        // console.log('Init created component and call to function get data from api server.');
        // this.msg = "Click vào button dưới để tăng giá trị lên 1 đơn vị!"
        // // Co the goi toi cac ham khac (trong methods)
        // this.initMatrix();
    },
    mounted() {
        /***********************************************************************************************************
         ******************** Once created, the interface is displayed and calls mounted. **************************
            **********************************************************************************************************/
        // Code JS chay o trong nay hoac dung cac thu vien khac nhu jQuery o day
        // jQuery code
        // $(document).ready(function () {
            // alert("3.14");
        // }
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
        funcHandleDataFromChild(data) {
          //gán biến ở component cha bằng dữ liệu gửi lên từ component con
          this.dataFromChild = data;
        },
        handleDetailEmployee(employee) {
          this.employeeNumberCurrent = employee;
          console.log("employeee", this.employeeNumberCurrent);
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

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
#main {
  width: 700px;
  height: 600px;
  border: 1px solid gray;
  margin: 0 auto;
  display: flex;
}
</style>

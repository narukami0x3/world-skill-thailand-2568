<template>
    <div>
        <div class="row mt-2">
            <div class="col"></div>
            <div class="col">
                <div class="card shadow-lg border-rounded p-3">
                    <h2 class="text-dark text-center">Login</h2>
                    <div class="form">
                        <div class="form-label">username</div>
                        <input type="text" name="" v-model="username" id="" class="form-control">
                    </div>
                    <div class="form">
                        <div class="form-label">password</div>
                        <input type="text" name="" v-model="password" id="" class="form-control">
                    </div>
                    <button class="btn btn-success text-center mt-2" @click="login(username,password)">login</button>
                </div>
            </div>
            <div class="col"></div>
        </div>
    </div>
</template>

<script setup>
import { useService } from '~/composable/service';
const { login } = useService()

const username = ref("")
const password = ref("")
</script>

<style lang="scss" scoped>

</style>
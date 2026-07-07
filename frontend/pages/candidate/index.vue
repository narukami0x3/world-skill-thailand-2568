<template>
    <div>
    <ul class="nav nav-tabs">
      <li class="nav-item">
        <a class="nav-link active" href="/candidate">หน้าแรก</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="/candidate/result">ผมลัพ</a>
      </li>
    </ul>
    <div class="p-2">
      <div class="row">
        <div class="col">
          <div class="card p-1" style="max-width: 450px;">
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>task</th>
                  <th>discription</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in task" :key="item.id">
                <td>{{ item.title }}</td>
                <td>{{ item.description }}</td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="col">
          <div class="card p-1" style="max-width: 450px;">
            <h2 class="text-center">my submission</h2><hr>
            <table class="table table-hover">
              <thead>
                <tr>
                  <th>frontend_url</th>
                  <th>backend_url</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item) in submission" :key="item.id">
                  <td>{{ item.frontend_url }}</td>
                  <td>{{ item.backend_url }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="col">
          <div class="card p-1">
            <h2 class="text-center">hello</h2>
          </div>
        </div>
      </div>
    </div>
    </div>
</template>

<script setup>
import { useService } from '~/composable/service';
const {gettask,getsubmission} = useService()

const task = ref("")
const submission = ref("")

const loadata = async () => {
  const res = await gettask()
  const res2 = await getsubmission()
  task.value = res.data[0]
  submission.value = res2.data[0]
}
onMounted(loadata)
</script>

<style lang="scss" scoped>

</style>
pipeline {
  agent { label any }

  stages {
    stage('Build and Up') {
      steps {
        sh 'docker compose up --build -d' 
      }
    }
  }
}

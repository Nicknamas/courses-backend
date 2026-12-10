pipeline {
  agent { label 'master' }

  stages {
    stage('Build and Up') {
      steps {
        sh 'docker compose up --build -d' 
      }
    }
  }
}

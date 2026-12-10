pipeline {
  agent { label any }

  stages {
    stage('Build and Up') {
      sh 'docker compose up --build -d' 
    }
  }
}

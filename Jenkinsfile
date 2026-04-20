pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh 'docker build -t stopwatch-app .'
                }
            }
        }

        stage('Run Container') {
            steps {
                script {
                    sh 'docker rm -f stopwatch || true'
                    sh 'docker run -d -p 8080:8080 --name stopwatch stopwatch-app'
                }
            }
        }
    }
}
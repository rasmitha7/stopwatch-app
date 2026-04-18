pipeline {
    agent any

    stages {

        stage('Clone Code') {
            steps {
                git 'https://github.com/rasmitha7/stopwatch-app.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t stopwatch-app .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker rm -f stopwatch-container || true'
            }
        }

        stage('Run Container') {
            steps {
                sh 'docker run -d -p 8086:80 --name stopwatch-container stopwatch-app'
            }
        }
    }
}
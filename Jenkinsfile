pipeline {
    agent any

    stages {
        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Suryaprakash-5/KNS.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t kns-restaurant:v1 .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f kns-container || true

                    docker run -d \
                        --name kns-container \
                        --restart unless-stopped \
                        -p 8081:80 \
                        kns-restaurant:v1
                '''
            }
        }
    }
}

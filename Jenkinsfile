pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "sudarshan2244/zomato-app"
    }

    stages {

        stage('Build') {
            steps {
                sh 'docker build -t $DOCKER_IMAGE .'
            }
        }

        stage('Login') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'Dockerhub',
                    usernameVariable: 'USER',
                    passwordVariable: 'PASS'
                )]) {
                    sh 'echo $PASS | docker login -u $USER --password-stdin'
                }
            }
        }

        stage('Push') {
            steps {
                sh 'docker push $DOCKER_IMAGE'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker stop zomato || true
                docker rm zomato || true
                docker run -d -p 80:3000 --name zomato $DOCKER_IMAGE
                '''
            }
        }
    }
}

pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "kamkhede/utgk-website"
        IMAGE_TAG = "v1"
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Checking out UTGK Website source code...'
                checkout scm
            }
        }
        stage('AWS SSH Connection Test') {
    steps {
        withCredentials([
            file(credentialsId: 'aws-ec2-key', variable: 'AWS_KEY')
        ]) {
            sh '''
                chmod 600 "$AWS_KEY"
                ssh -i "$AWS_KEY" \
                -o StrictHostKeyChecking=no \
                ubuntu@3.26.49.210 \
                "echo AWS_SSH_CONNECTION_SUCCESS"
            '''
        }
    }
}

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker Image...'
                sh 'docker build -t $DOCKER_IMAGE:$IMAGE_TAG .'
            }
        }

        stage('Docker Hub Login') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-cred',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                }
            }
        }

        stage('Push Image to Docker Hub') {
            steps {
                sh 'docker push $DOCKER_IMAGE:$IMAGE_TAG'
            }
        }

        stage('Deployment Status') {
            steps {
                echo 'UTGK Docker Image pushed successfully!'
            }
        }
    }

    post {
        success {
            echo 'UTGK CI/CD Pipeline Completed Successfully!'
        }

        failure {
            echo 'UTGK CI/CD Pipeline Failed!'
        }
    }
}
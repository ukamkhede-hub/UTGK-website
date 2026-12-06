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

        stage('Deploy to AWS EC2') {
            steps {
                echo 'Deploying UTGK Website to AWS EC2...'

                withCredentials([
                    file(credentialsId: 'aws-ec2-key', variable: 'AWS_KEY')
                ]) {
                    sh '''
                        chmod 600 "$AWS_KEY"

                        ssh -i "$AWS_KEY" \
                        -o StrictHostKeyChecking=no \
                        ubuntu@3.26.49.210 \
                        'sudo docker pull kamkhede/utgk-website:v1 &&
                         (sudo docker rm -f utgk-website || true) &&
                         sudo docker run -d \
                         --name utgk-website \
                         -p 80:80 \
                         --restart unless-stopped \
                         kamkhede/utgk-website:v1'
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo 'Deploying UTGK Website to Kubernetes...'

                withCredentials([
                    file(credentialsId: 'kubeconfig-file', variable: 'KUBECONFIG_FILE')
                ]) {
                    sh '''
                        chmod 600 "$KUBECONFIG_FILE"

                        export KUBECONFIG="$KUBECONFIG_FILE"

                        echo "Checking Kubernetes Cluster..."
                        kubectl get nodes

                        echo "Restarting UTGK Website Deployment..."
                        kubectl rollout restart deployment/utgk-website -n utgk

                        echo "Waiting for Kubernetes Rollout..."
                        kubectl rollout status deployment/utgk-website -n utgk --timeout=180s

                        echo "KUBERNETES_DEPLOYMENT_SUCCESS"
                    '''
                }
            }
        }

        stage('Deployment Status') {
            steps {
                echo 'UTGK Website deployed successfully to AWS EC2 and Kubernetes!'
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
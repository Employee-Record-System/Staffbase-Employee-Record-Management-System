pipeline {
    agent any

    tools {
        // These tools should be configured in Manage Jenkins -> Global Tool Configuration
        nodejs "node" 
        // Note: Maven is handled by the wrapper (mvnw.cmd), but you may need JDK configured
    }

    environment {
        // Define your Docker Registry credentials ID and image names if needed
        DOCKER_REGISTRY = "docker.io"
        DOCKER_CREDENTIALS_ID = "docker-hub-credentials"
        BACKEND_IMAGE = "rathan005/employee-backend"
        FRONTEND_IMAGE = "rathan005/employee-frontend"
    }

    stages {
        stage('Checkout') {
            steps {
                // This checks out the code from the SCM configured in the Jenkins job
                checkout scm
            }
        }

        stage('Backend Build') {
            steps {
                dir('Backend/employee-record-system') {
                    script {
                        echo "Building Backend..."
                        if (isUnix()) {
                            sh 'chmod +x mvnw'
                            sh './mvnw clean package -DskipTests'
                        } else {
                            bat 'mvnw.cmd clean package -DskipTests'
                        }
                    }
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('Frontend') {
                    script {
                        echo "Building Frontend..."
                        if (isUnix()) {
                            sh 'npm install'
                            sh 'npm run build'
                        } else {
                            bat 'npm install'
                            bat 'npm run build'
                        }
                    }
                }
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    echo "Rebuilding Docker images..."
                    if (isUnix()) {
                        sh 'docker-compose build'
                    } else {
                        bat 'docker-compose build'
                    }
                }
            }
        }

        stage('Deploy') {
            steps {
                script {
                    echo "Deploying application..."
                    if (isUnix()) {
                        sh 'docker-compose down'
                        sh 'docker-compose up -d'
                    } else {
                        bat 'docker-compose down'
                        bat 'docker-compose up -d'
                    }
                }
                echo "Application deployed successfully using Docker Compose!"
            }
        }
    }

    post {
        always {
            echo "Cleaning up workspace..."
            cleanWs()
        }
        success {
            echo "CI/CD Pipeline finished successfully!"
        }
        failure {
            echo "CI/CD Pipeline failed. Check the logs for details."
        }
    }
}

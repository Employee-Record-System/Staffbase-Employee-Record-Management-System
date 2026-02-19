pipeline {
    agent any

    tools {
        nodejs "node" 
    }

    environment {
        // Change this if your Registry Name is different
        AZURE_REGISTRY = "employeesystemreg.azurecr.io" 
        ACR_CREDENTIALS_ID = "azure-registry-credentials"
        BACKEND_IMAGE = "${AZURE_REGISTRY}/employee-backend"
        FRONTEND_IMAGE = "${AZURE_REGISTRY}/employee-frontend"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Backend Build') {
            steps {
                dir('Backend/employee-record-system') {
                    script {
                        echo "Building Backend JAR..."
                        bat 'mvnw.cmd clean package -DskipTests'
                    }
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('Frontend') {
                    script {
                        echo "Building Frontend Assets..."
                        bat 'npm install'
                        bat 'npm run build'
                    }
                }
            }
        }

        stage('Docker Build & Push') {
            steps {
                script {
                    echo "Building and Pushing Docker Images to Azure..."
                    withCredentials([usernamePassword(credentialsId: "${ACR_CREDENTIALS_ID}", passwordVariable: 'ACR_PASSWORD', usernameVariable: 'ACR_USERNAME')]) {
                        // Login to Azure Registry
                        bat "docker login ${AZURE_REGISTRY} -u ${ACR_USERNAME} -p ${ACR_PASSWORD}"
                        
                        // Build and Tag Backend
                        bat "docker build -t ${BACKEND_IMAGE}:latest ./Backend/employee-record-system"
                        bat "docker push ${BACKEND_IMAGE}:latest"

                        // Build and Tag Frontend
                        bat "docker build -t ${FRONTEND_IMAGE}:latest ./Frontend"
                        bat "docker push ${FRONTEND_IMAGE}:latest"
                    }
                }
            }
        }

        stage('Deploy Trigger') {
            steps {
                echo "Azure Web App will automatically pull the new image if CD is enabled."
                echo "Alternatively, you can manually restart the Web App in the Azure Portal."
            }
        }
    }

    post {
        success {
            echo "CI/CD Pipeline finished successfully! Images are now in Azure ACR."
        }
        failure {
            echo "CI/CD Pipeline failed. Check the logs for details."
        }
    }
}

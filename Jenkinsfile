pipeline {
    agent any
    environment {
        folderName = '' // Initialize the variable at the top level
    }
    stages {

        stage('Create Zip') {
            steps {
                script {
                    def timestamp = new Date().format('yyyyMMdd_HHmmss')
                    folderName = "latest_code_${timestamp}"
                    sh "pwd"
                    sh "npm install"
                    sh "npm install ngx-material-timepicker"
                    sh "ng build"
                    sh "mkdir -p /var/lib/jenkins/uat_cbp_student_builds"
		    sh "cp /Jenkins-Scripts/uat_cbp_student_script.yaml ."
		    sh "cp /Jenkins-Scripts/uat/inventory.ini ."
                    dir('/var/lib/jenkins/workspace/CBP-UAT-STUDENT-FE/dist'){
                    sh "zip -r /var/lib/jenkins/uat_cbp_student_builds/${folderName}.zip class-booking-plus-student-portal-web"
                    }
		    
                }
            }
        }
       stage('Run Ansible') {
            steps {
                 sh "pwd"
                withEnv(['LATEST_CODE_FOLDER=${folderName}']) {
               sh "ansible-playbook -i inventory.ini uat_cbp_student_script.yaml -e LATEST_CODE_FOLDER='${folderName}'"
                    }
               }
            }

    }
}

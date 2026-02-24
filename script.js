function toggleStyle(id){
    allBtn.classList.remove('btn-primary');
    interviewBtn.classList.remove('btn-primary');
    rejectedBtn.classList.remove('btn-primary');

    const clickedBtn = document.getElementById(id);
    clickedBtn.classList.add('btn-primary');

    if(id=='interview-btn'){
        jobContainerId.classList.add('hidden'); 
        filterSection.classList.remove('hidden');
        renderInterview();
    }else if(id == 'rejected-btn'){
        jobContainerId.classList.add('hidden'); 
        filterSection.classList.remove('hidden');
        renderRejected();
    }
    else if(id=='all-btn'){
        jobContainerId.classList.remove('hidden');
        filterSection.classList.add('hidden');
    }
}

let totalCount = document.getElementById('total-count');
let interviewCount = document.getElementById('interview-count');
let rejectedCount = document.getElementById('rejected-count');
let sectionJobCount = document.getElementById('section-job-count');


const jobContainerId = document.getElementById('job-container-id');
const filterSection = document.getElementById('filter-section');

const allBtn = document.getElementById('all-btn');
const interviewBtn = document.getElementById('interview-btn');
const rejectedBtn = document.getElementById('rejected-btn');


let interviewList = [];
let rejectedList = [];

function totalJobCount(){
    totalCount.innerText = jobContainerId.children.length;
    sectionJobCount.innerText = jobContainerId.children.length;
}
totalJobCount();

//Job container

function handleJobClick(event){
    if(event.target.closest('.right')){
        const jobDiv = event.target.closest('.bg-white');
        const delCompany = jobDiv.querySelector('.company-name').innerText;

        interviewList = interviewList.filter(item => item.companyName !== delCompany);
        rejectedList = rejectedList.filter(item => item.companyName !== delCompany);

        jobDiv.remove();
        updateInterview();
        updateRejected();
        totalJobCount();
        checkNoJobs();
    }

    const parentNode = event.target.closest('.left');
    if(!parentNode) return;

    const companyName = parentNode.querySelector('.company-name').innerText;
    const jobTitle = parentNode.querySelector('.job-title').innerText;
    const jobType = parentNode.querySelector('.job-type').innerText;
    const jobDesc = parentNode.querySelector('.job-desc').innerText;

    if(event.target.classList.contains('interview')){
        parentNode.querySelector('.job-status').innerText = 'Interview';


        rejectedList = rejectedList.filter(item => item.companyName !== companyName);
        updateRejected();


        if(!interviewList.find(item => item.companyName === companyName)){
            interviewList.push({
                companyName,
                jobTitle,
                jobType,
                jobStatus: 'Interview',
                jobDesc
            });
        }

        updateInterview();
        renderInterview();
    }

    if(event.target.classList.contains('rejected')){
        parentNode.querySelector('.job-status').innerText = 'Rejected';

    
        interviewList = interviewList.filter(item => item.companyName !== companyName);
        updateInterview();

        if(!rejectedList.find(item => item.companyName === companyName)){
            rejectedList.push({
                companyName,
                jobTitle,
                jobType,
                jobStatus: 'Rejected',
                jobDesc
            });
        }

        updateRejected();
        renderRejected();
    }
}


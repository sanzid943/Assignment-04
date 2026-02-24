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


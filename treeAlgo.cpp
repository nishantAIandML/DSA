#include <bits/stdc++.h>
using namespace std;
struct Tree{
    int data;
    Tree* left;
    Tree* right;
    Tree(int x){
        left=NULL;
        right=NULL;
        data=x;
    }
};
class Solution{
    /*void topview(Tree* root,map<int,int>&mp,int dist){
        if(root==NULL){
            return;
        }
        if(mp.find(dist)==mp.end()){
            mp[dist]=root->data;
        }
        topview(root->left,mp,dist-1);
        topview(root->right,mp,dist+1);
    }
    public:
    vector<int> topView(Tree *root) {
        map<int,int>mp;
        topview(root,mp,0);
        vector<int>ans;
        for(auto i=mp.begin();i!=mp.end();i++){
            ans.push_back(i->second);
        }
        return ans;
    }*/
    /*void recur(Tree* root,int level,map<int,int>& mp){
        if(root==NULL){
            return;
        }
        if(mp.find(level)==mp.end()){
            mp[level]=root->data;
        }
        recur(root->left,level+1,mp);
        recur(root->right,level+1,mp);
    }
    public:
    vector<int> leftView(Tree *root) {
        vector<int>ans;
        map<int,int>mp;
        int level=1;
        recur(root,level,mp);
        for(auto i=mp.begin();i!=mp.end();i++){
            ans.push_back(i->second);
        }
        return ans;
    }
    void recur1(Tree* root,vector<int>& ans){
        if(root==NULL){return;}
        if(!root->left && !root->right){
            ans.push_back(root->data);
            return;
        }
        recur1(root->left,ans);
        recur1(root->right,ans);
    }
    public:
    vector<int> leafNode(Tree* root){
        vector<int>ans;
        recur1(root,ans);
        return ans;
    }*/
    /*int maxSum(Tree* root,int* max_sum){
        int val1=root->data;
        int val2=-1e5-1;
        int val3=-1e5-1;
        if(root->left){
            val2=maxSum(root->left,max_sum);
        }
        if(root->right){
            val3=maxSum(root->right,max_sum);
        }
        *max_sum=max({*max_sum,root->data,val1+val2+val3});
        return max({val1+val2,val1+val3,val1});
    }
    public:
    int findMaxSum(Tree* root) {
        int max_sum=-1e5-1;
        int ans=maxSum(root,&max_sum);
        return max_sum;
    }*/
};
int main(){
    Solution s;
    Tree* root=new Tree(10);
    root->left=new Tree(2);
    root->left->left=new Tree(20);
    root->left->right=new Tree(1);
    root->right=new Tree(10);
    root->right->right=new Tree(-25);
    root->right->right->left=new Tree(3);
    root->right->right->right=new Tree(4);
    cout<<s.findMaxSum(root);
    // vector<int>ans=s.topView(root);
    // for(int i:ans){
        // cout<<i<<" ";
    // }
}